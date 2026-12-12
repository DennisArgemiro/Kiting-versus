import { norm } from "../core/math.js";

/**
 * League of Legends command model.
 *
 *   right click on ground  -> move order
 *   right click on enemy   -> attack order (walk into range, then attack)
 *   A + click              -> attack-move order
 *   S                      -> stop
 *   Q / W / E / R          -> cast, aimed with the mouse
 *
 * An order is sticky until it is replaced: that is why kiting works the way
 * it does - you order an attack, then order a move to break away, then order
 * the attack again.
 */

export const ORDER = {
  STOP: "stop",
  MOVE: "move",
  ATTACK: "attack",
  ATTACK_MOVE: "attackMove",
};

const STOP_RADIUS = 45;

export class Controller {
  constructor(player) {
    this.player = player;
    this.order = { kind: ORDER.STOP };
    this.moving = 0;
    this.lastOrderKind = ORDER.STOP;
  }

  stop() {
    this.order = { kind: ORDER.STOP };
  }

  moveTo(x, y) {
    this.order = { kind: ORDER.MOVE, point: { x, y } };
  }

  /**
   * Atacar uma unidade. `chase` é true no PC/LoL (anda até o alcance), mas o
   * mobile usa `chase: false`: ataca quando o alvo está no alcance e NUNCA
   * move o campeão sozinho — a distância é controlada pelo joystick.
   */
  attackUnit(unit, { chase = true } = {}) {
    if (!unit || !unit.alive) return;
    this.order = { kind: ORDER.ATTACK, target: unit, chase: chase !== false };
  }

  /** Target lock mobile: mantém o alvo, sem perseguição automática. */
  lockTarget(unit) {
    this.attackUnit(unit, { chase: false });
  }

  attackMoveTo(x, y) {
    this.order = { kind: ORDER.ATTACK_MOVE, point: { x, y } };
  }

  get target() {
    return this.order.kind === ORDER.ATTACK ? this.order.target : null;
  }

  /**
   * Runs the current order for one simulation step.
   * Returns { attacked, moved, order } so drills can measure the rhythm.
   */
  update(dt, world) {
    const player = this.player;
    const result = { attacked: null, moved: false, order: this.order.kind };
    this.moving = 0;

    if (!player || !player.alive || !world) {
      if (player) {
        player.moving = 0;
        this.order = { kind: ORDER.STOP };
      }
      return result;
    }

    switch (this.order.kind) {
      case ORDER.MOVE: {
        const p = this.order.point;
        const d = Math.hypot(p.x - player.x, p.y - player.y);
        if (d <= STOP_RADIUS) {
          this.order = { kind: ORDER.STOP };
          break;
        }
        const dir = norm(p.x - player.x, p.y - player.y);
        const before = { x: player.x, y: player.y };
        player.moveDirection(dir.x, dir.y, dt);
        result.moved = Math.hypot(player.x - before.x, player.y - before.y) > 0.01;
        this.moving = 1;
        break;
      }

      case ORDER.ATTACK: {
        const target = this.order.target;
        if (!target || !target.alive) {
          this.order = { kind: ORDER.STOP };
          break;
        }
        const d = Math.hypot(target.x - player.x, target.y - player.y);
        if (d > player.attackRange * 0.96) {
          // Fora do alcance. No PC (LoL) o campeão anda sozinho até o alvo;
          // no mobile (chase: false) a distância é responsabilidade do
          // joystick — o ataque nunca puxa o personagem.
          if (this.order.chase === false) {
            // Parado: encara o alvo. Andando: preserva a direção do joystick
            // (nada de "andar de costas" por causa do target lock).
            if (!player.analogMoving) player.faceTowards(target.x, target.y);
            break;
          }
          const dir = norm(target.x - player.x, target.y - player.y);
          const before = { x: player.x, y: player.y };
          player.moveDirection(dir.x, dir.y, dt);
          result.moved = Math.hypot(player.x - before.x, player.y - before.y) > 0.01;
          this.moving = 1;
          player.faceTowards(target.x, target.y);
        } else {
          player.faceTowards(target.x, target.y);
          if (player.canAttack()) {
            player.startAttack(target);
            result.attacked = target;
          }
        }
        break;
      }

      case ORDER.ATTACK_MOVE: {
        const p = this.order.point;
        const d = Math.hypot(p.x - player.x, p.y - player.y);
        // Attack-move verdadeiro: ataca o primeiro inimigo DENTRO do alcance (não 1.5x).
        const victim = world.nearest ? world.nearest(player.x, player.y, player.attackRange, (u) => u && u.team !== player.team && u.alive) : null;
        if (victim && victim.alive) {
          player.faceTowards(victim.x, victim.y);
          if (player.canAttack()) {
            player.startAttack(victim);
            result.attacked = victim;
          }
        }
        if (d > STOP_RADIUS) {
          const dir = norm(p.x - player.x, p.y - player.y);
          const before = { x: player.x, y: player.y };
          player.moveDirection(dir.x, dir.y, dt);
          result.moved = Math.hypot(player.x - before.x, player.y - before.y) > 0.01;
          this.moving = 1;
        } else if (!victim) {
          this.order = { kind: ORDER.STOP };
        }
        break;
      }

      default:
        break;
    }

    this.lastOrderKind = this.order.kind;
    // Analógico mobile move fora do sistema de ordens; preserva o estado de
    // caminhada para a animação não "deslizar" parado.
    player.moving = Math.max(this.moving, player.analogMoving ? 1 : 0);
    return result;
  }
}

/**
 * Which unit (if any) sits under the cursor.
 * `radius` is generous on purpose: in LoL you click the champion model.
 *
 * Só unidades que o jogador pode atacar: nunca o próprio jogador
 * (team "player") nem aliados (team "ally" — ex.: carry no Peel).
 */
export function unitUnderCursor(world, x, y, radius = 120) {
  if (!world || !world.nearest) return null;
  return world.nearest(x, y, radius, (u) => u && u.alive && u.team !== "player" && u.team !== "ally");
}

/** Human readable label for the current order, used by the HUD. */
export function orderLabel(controller) {
  switch (controller.order.kind) {
    case ORDER.MOVE:
      return "Movendo";
    case ORDER.ATTACK:
      return "Atacando";
    case ORDER.ATTACK_MOVE:
      return "Atacando e avançando";
    default:
      return "Parado";
  }
}


