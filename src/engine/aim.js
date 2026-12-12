import { norm } from "../core/math.js";

/**
 * AimPreview — mira estilo LoL PC.
 * - Hover no slot do HUD: mostra o range/shape no cursor (preview).
 * - Segurar Q/W/E/R (tecla ou botão HUD): a mira segue o cursor com
 *   marcador de direção do projétil; soltar conjura na direção atual.
 * Puro (geometria); a cena desenha.
 */
export function aimFromSpell(spell, casterX, casterY, aimX, aimY) {
  const range = spell?.range ?? spell?.length ?? 800;
  const dx = aimX - casterX; const dy = aimY - casterY;
  const d = Math.hypot(dx, dy);
  const clamped = d > range ? range : d;
  const nx = d > 0 ? dx / d : 1; const ny = d > 0 ? dy / d : 0;
  const clampX = casterX + nx * clamped; const clampY = casterY + ny * clamped;
  return {
    spell, range, dist: d,
    dirX: nx, dirY: ny,
    clampX, clampY,
    kind: spell?.shape === "circle" ? "circle" : spell?.shape === "cone" ? "cone" : spell?.shape === "self" ? "self" : "linear",
  };
}

export class AimPreview {
  constructor() { this.slots = null; }
  /** Retorna o slot em mira ativa (segurando) ou de hover, ou null. */
  activeSlot(input) {
    if (input?.aimSlot) return input.aimSlot;
    return input?.aimHoverSlot || null;
  }
  /** Atualiza estado de segura/solta; retorna { slot, released } para commitar. */
  tick(input, player) {
    if (!player?.spells?.size && !player?.data?.spells?.length) {
      if (input.aimSlot) input.aimSlot = null;
      return null;
    }
    // Mobile: o arrasto no botão da habilidade define a direção da mira.
    // Nada de herdar a direção do analógico/facing enquanto o dedo arrasta.
    const applyTouchAim = () => {
      if (!input.touchAim) return;
      let ax = input.touchAim.x;
      let ay = input.touchAim.y;
      if (!ax && !ay) {
        // Sem arrasto ainda: usa a direção em que o campeão está olhando.
        ax = player.facing?.x || 1;
        ay = player.facing?.y || 0;
      }
      // Auto-mira mobile define `distance` para cair exatamente no alvo
      // (importante para habilidades de círculo). Arrastar usa o alcance cheio.
      const R = input.touchAim.distance ?? 10000;
      input.mouse = { x: player.x + ax * R, y: player.y + ay * R };
    };
    // Toque rápido: pointerdown+up aconteceu entre dois frames.
    if (input.touchTapSlot) {
      const tapSlot = input.touchTapSlot;
      input.touchTapSlot = null;
      // Ignora toque antigo (ex.: feito durante o countdown do treino).
      const age = input.touchTapAt ? performance.now() - input.touchTapAt : 0;
      if (age < 700 && !input.aimSlot && player.spells?.get(tapSlot)) {
        applyTouchAim();
        input.touchAim = null;
        return { slot: tapSlot, released: true };
      }
    }
    // Inicia ao segurar
    for (const slot of ["Q", "W", "E", "R"]) {
      if (input.abilityHeld?.[slot] && !input.aimSlot) {
        if (player.spells?.get(slot)) input.aimSlot = slot;
      }
    }
    if (input.aimSlot) applyTouchAim();
    // Soltou a tecla/botão em mira: commita
    if (input.aimSlot && !input.abilityHeld?.[input.aimSlot]) {
      const slot = input.aimSlot;
      input.aimSlot = null;
      input.touchAim = null;
      return { slot, released: true };
    }
    return null;
  }
}
export const aimPreview = new AimPreview();
