/**
 * PowerupManager — módulo único responsável por ciclos de power-up:
 * spawn, decaimento por tempo e coleta por contato.
 *
 * Usável por qualquer modo/treino: recebe a arena, um RNG e as unidades
 * que podem coletar. As classes de power-up ficam em arquivos próprios
 * (Heal.js, AttackSpeed.js, MoveSpeed.js).
 */
import { FALLBACK_POWERUP_DEFINITIONS, normalizePowerupDefinitions } from "./definitions.js";

function applyDefinition(definition, player, context = {}) {
  const duration = definition.duration > 0 ? definition.duration : 0;
  switch (definition.type) {
    case "heal": {
      const heal = Math.max(1, Math.floor((player.maxHp || 0) * definition.intensity));
      player.hp = Math.min(player.maxHp, player.hp + heal);
      return { type: definition.type, amount: heal };
    }
    case "atkSpeed":
      player.buffAttackSpeed = definition.intensity;
      player.buffAttackSpeedTimer = duration;
      return { type: definition.type, duration };
    case "movSpeed":
      player.buffMoveSpeed = definition.intensity;
      player.buffMoveSpeedTimer = duration;
      return { type: definition.type, duration };
    case "range":
      if (player._baseAttackRange === undefined) player._baseAttackRange = player.attackRange;
      player.attackRange = Math.floor(player._baseAttackRange * definition.intensity);
      player.buffRangeTimer = duration;
      return { type: definition.type, duration };
    case "vamp":
      player.buffVamp = definition.intensity;
      player.buffVampTimer = duration;
      return { type: definition.type, duration, lifesteal: definition.intensity };
    case "atkSpeedNerf": {
      const opponent = context.opponents?.[0];
      if (opponent) {
        opponent.debuffAttackSpeed = definition.intensity;
        opponent.debuffAttackSpeedTimer = duration;
      }
      return { type: definition.type, duration };
    }
    case "movSpeedNerf": {
      const opponent = context.opponents?.[0];
      if (opponent) {
        opponent.debuffMoveSpeed = definition.intensity;
        opponent.debuffMoveSpeedTimer = duration;
      }
      return { type: definition.type, duration };
    }
    default:
      return { type: definition.type };
  }
}

export class PowerupManager {
  constructor({ arena, rng, world, maxPowerups = 3, spawnInterval = { min: 12, max: 20 }, definitions = null } = {}) {
    this.arena = arena;
    this.rng = rng;
    this.world = world;
    this.maxPowerups = maxPowerups;
    this.spawnInterval = spawnInterval;
    this.spawnTimer = 5;
    this.items = [];
    this.sequence = 0;
    // `null` = jogo offline (usa os padrões legados). Array = lista autoritativa
    // do servidor: uma lista vazia significa que o admin desativou tudo.
    this.definitions = definitions == null
      ? FALLBACK_POWERUP_DEFINITIONS
      : normalizePowerupDefinitions(definitions);
  }

  /** Cria um power-up aleatório em posição aleatória da arena. */
  spawn() {
    if (!this.definitions.length) return null;
    const margin = 200;
    const definition = this.definitions[Math.floor(this.rng.range(0, this.definitions.length))];
    const item = {
      id: `${definition.id}-${++this.sequence}`,
      type: definition.type,
      name: definition.name,
      color: definition.color,
      icon: definition.icon,
      apply: (unit, context) => applyDefinition(definition, unit, context),
      x: this.rng.range(margin, this.arena.w - margin),
      y: this.rng.range(margin, this.arena.h - margin),
      life: 30,
      collected: false,
    };
    this.items.push(item);
    return item;
  }

  /**
   * Tick: decai o timer de spawn, decai a vida dos itens e aplica coleta
   * por proximidade para as unidades passadas em `units`.
   */
  update(dt, units = []) {
    this.spawnTimer -= dt;
    if (this.spawnTimer <= 0 && this.items.length < this.maxPowerups) {
      this.spawn();
      this.spawnTimer = this.rng.range(this.spawnInterval.min, this.spawnInterval.max);
    }

    for (let i = this.items.length - 1; i >= 0; i--) {
      const pu = this.items[i];
      if (!pu) { this.items.splice(i, 1); continue; }
      pu.life = (pu.life ?? 30) - dt;
      if (pu.life <= 0) {
        this.items.splice(i, 1);
        continue;
      }

      for (const unit of units) {
        if (!unit || !unit.alive || pu.collected) continue;
        const d = Math.hypot(unit.x - pu.x, unit.y - pu.y);
        if (d < (unit.radius || 65) + 40) {
          pu.collected = true;
          // Power-ups de nerf afetam o oponente; os demais usam só o coletor.
          const opponents = units.filter((u) => u && u !== unit && u.team !== unit.team);
          pu.apply?.(unit, { opponents, world: this.world });
          // Feedback visual de coleta
          if (this.world && typeof this.world.effect === "function") {
            try {
              this.world.effect("text", pu.x, pu.y, {
                text: pu.name ?? "Power-up",
                color: pu.color ?? "#ffffff",
                duration: 1.2,
                radius: 0,
                grow: 0,
              });
            } catch (e) { console.error("[Powerup] efeito erro", e); }
          }
          this.items.splice(i, 1);
          break;
        }
      }
    }
  }

  /** Lista imutável para renderização. */
  get list() {
    return this.items;
  }
}
