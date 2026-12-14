/**
 * attackSpeed (ataques por segundo — a face editada no /admin do game-server)
 * x attackPeriod (segundos entre ataques — o campo usado na simulação).
 *
 * O client mantém `attackPeriod` como fonte de runtime (é o valor com o qual o
 * jogo sempre rodou) e deriva `attackSpeed` dele para exibição; quando um
 * registro vem só com a velocidade (ex.: dado novo criado no CMS), o período é
 * derivado de ela. Assim, editar a velocidade de ataque no servidor muda a
 * gameplay de verdade e o HUD mostra o valor efetivo.
 */

function finite(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

function round6(n) {
  return Math.round(n * 1e6) / 1e6;
}

/** attackPeriod efetiva (padrão legado do client: 0.625s). */
export function resolveAttackPeriod(stats = {}) {
  const period = finite(stats.attackPeriod);
  if (period !== null && period > 0) return period;
  const speed = finite(stats.attackSpeed);
  if (speed !== null && speed > 0) return 1 / speed;
  return 0.625;
}

/** attackSpeed canônica (1 / attackPeriod) para exibição/HUD. */
export function resolveAttackSpeed(stats = {}) {
  const period = finite(stats.attackPeriod);
  if (period !== null && period > 0) return round6(1 / period);
  const speed = finite(stats.attackSpeed);
  if (speed !== null && speed > 0) return round6(speed);
  return 1.6;
}

/**
 * Windup do auto-attack: nunca maior que o intervalo entre ataques, senão o
 * casting engasga a velocidade de ataque (e o buff do power-up).
 */
export function resolveAttackCast(stats = {}, period = resolveAttackPeriod(stats)) {
  const cast = finite(stats.attackCastTime);
  const value = cast === null ? 0.3 : Math.max(0, cast);
  return Math.min(value, period);
}

/** Cópia dos stats com attackSpeed/attackPeriod/attackCastTime consistentes. */
export function normalizeAttackTiming(stats = {}) {
  const period = resolveAttackPeriod(stats);
  return {
    ...stats,
    attackPeriod: period,
    attackSpeed: resolveAttackSpeed({ ...stats, attackPeriod: period }),
    attackCastTime: resolveAttackCast(stats, period),
  };
}

/** Normaliza os stats de uma lista de campeões (mutação controlada). */
export function normalizeChampions(champions = []) {
  for (const champion of champions) {
    if (champion && champion.stats) champion.stats = normalizeAttackTiming(champion.stats);
  }
  return champions;
}
