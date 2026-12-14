/**
 * Sistema modular de efeitos de habilidades — Fase 1 do catálogo
 * (game-server/catalogo_habilidades.md). ESPelho de game-server/src/effects.mjs:
 * normalizeSpell, applyEffect/applyEffects, tickStatuses e os gates de CC.
 *
 * O client não precisa dos metadados completos do editor (EFFECT_META fica no
 * servidor e é servido por GET /api/effects/meta); aqui só há os padrões de
 * parámetros usados pela normalização e pela execução.
 *
 * REGRA: só existe tipo neste arquivo se o motor executa o comportamento.
 */

function num(value, fallback) {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

/** Padrões/params por mecânica — devem espelhar EFFECT_TYPES do servidor. */
const EFFECT_PARAMS = {
  dash: { target: "self", distance: 400, speed: 1600 },
  blink: { target: "self", distance: 500 },
  knockback: { target: "hit", distance: 300 },
  pull: { target: "hit", distance: 300 },
  stun: { target: "hit", duration: 1 },
  root: { target: "hit", duration: 1.5 },
  silence: { target: "hit", duration: 1.5 },
  disarm: { target: "hit", duration: 1 },
  slow: { target: "hit", intensity: 0.5, duration: 2 },
  cripple: { target: "hit", intensity: 0.7, duration: 2 },
  damage: { target: "hit", amount: 60, adRatio: 0, damageType: "MAGIC_DAMAGE" },
  dot: { target: "hit", dps: 20, duration: 3, interval: 0.5, damageType: "MAGIC_DAMAGE" },
  shield: { target: "self", amount: 100, percent: 0, duration: 4 },
  heal: { target: "self", amount: 80, percent: 0 },
  buffAttackSpeed: { target: "self", intensity: 1.3, duration: 5 },
  buffMoveSpeed: { target: "self", intensity: 1.3, duration: 5 },
  buffDamage: { target: "self", intensity: 1.3, duration: 5 },
  buffRange: { target: "self", intensity: 1.3, duration: 5 },
  buffVamp: { target: "self", intensity: 0.2, duration: 5 },

  /* Invocação (Fase 2) */
  summon: { target: "self", duration: 30, hp: 300, attackDamage: 40, attackRange: 200, moveSpeed: 280, attackPeriod: 1.2, radius: 35 },

  /* Armadilhas (Fase 2) */
  trap: { target: "self", duration: 60, triggerRadius: 120, damage: 80, effectType: "none", effectDuration: 1.5, effectIntensity: 0.5 },

  /* Canais (Fase 2) */
  channel: { target: "self", channelTime: 2, interruptible: 1, channelEffects: [] },
};

const DAMAGE_TYPES = ["MAGIC_DAMAGE", "PHYSICAL_DAMAGE", "TRUE_DAMAGE"];
const SHAPES = ["self", "linear", "circle", "cone"];

function normalizeEffect(effect) {
  if (!effect || typeof effect !== "object") return null;
  const params = EFFECT_PARAMS[effect.type];
  if (!params) return null;
  const out = { type: effect.type, enabled: effect.enabled !== false };
  for (const [key, def] of Object.entries(params)) {
    if (key === "target") continue;
    if (key === "damageType") {
      out[key] = DAMAGE_TYPES.includes(effect[key]) ? effect[key] : def;
    } else {
      out[key] = num(effect[key], def);
    }
  }
  out.target = ["hit", "self"].includes(effect.target) ? effect.target : params.target;
  return out;
}

/**
 * Reconcilia uma habilidade com o modelo modular (effects[]), preservando o
 * comportamento do motor legado para registros antigos (mesma regra do
 * servidor): "self" cura 20% + buff de dano; os demais aplicam dano na colisão.
 */
export function normalizeSpell(spell) {
  const s = spell && typeof spell === "object" ? spell : {};
  const shape = SHAPES.includes(s.shape) ? s.shape : "self";
  const norm = {
    ...s,
    slot: typeof s.slot === "string" && s.slot ? s.slot : "Q",
    type: s.type === "passive" ? "passive" : "active",
    enabled: s.enabled !== false,
    shape,
    affects: ["enemies", "allies", "both"].includes(s.affects) ? s.affects : "enemies",
    pierce: s.pierce === true,
    castTime: Math.max(0, num(s.castTime, 0.25)),
    range: Math.max(0, num(s.range, 0)),
    length: Math.max(0, num(s.length, 0)),
    width: Math.max(0, num(s.width, 0)),
    radius: Math.max(0, num(s.radius, 0)),
    speed: Math.max(0, num(s.speed, 0)),
    cooldown: Math.max(0, num(s.cooldown, 0)),
    cost: Math.max(0, num(s.cost, 0)),
    damage: Math.max(0, num(s.damage, 0)),
    damageType: DAMAGE_TYPES.includes(s.damageType) ? s.damageType : "MAGIC_DAMAGE",
  };

  let effects = Array.isArray(s.effects)
    ? s.effects.map(normalizeEffect).filter(Boolean)
    : [];

  if (!Array.isArray(s.effects) || !s.effects.length) {
    if (shape === "self") {
      effects = [
        { type: "heal", target: "self", enabled: true, amount: 0, percent: 0.2 },
        { type: "buffDamage", target: "self", enabled: true, intensity: 1.45, duration: 3.5 },
      ];
    } else {
      const flat = Math.max(0, num(s.damage, 0));
      effects = [
        {
          type: "damage", target: "hit", enabled: true,
          amount: flat,
          adRatio: flat > 0 ? 0 : (shape === "circle" ? 1.2 : 1.1),
          damageType: norm.damageType,
        },
      ];
    }
  }
  norm.effects = effects;

  const damageEffect = effects.find((e) => e.type === "damage" && e.target === "hit" && e.enabled !== false);
  if (damageEffect) {
    norm.damage = Math.max(0, num(damageEffect.amount, 0));
    norm.damageType = damageEffect.damageType || norm.damageType;
  } else if (effects.length) {
    norm.damage = 0;
  }
  return norm;
}

/* ────────────────────────── execução ────────────────────────── */

/** Campos de estado de CC/escudo/DoT/dash que toda unidade precisa carregar. */
export function initStatusFields(unit) {
  unit.stunTimer = 0;
  unit.rootTimer = 0;
  unit.silenceTimer = 0;
  unit.disarmTimer = 0;
  unit.shield = 0;
  unit.shieldTimer = 0;
  unit.dot = null;
  unit.dashState = null;
  unit.knockState = null;
  return unit;
}

/** Zera status ao morrer. */
export function clearStatuses(unit) {
  unit.stunTimer = 0;
  unit.rootTimer = 0;
  unit.silenceTimer = 0;
  unit.disarmTimer = 0;
  unit.shield = 0;
  unit.shieldTimer = 0;
  unit.dot = null;
  unit.dashState = null;
  unit.knockState = null;
}

function clampToArena(point, arena) {
  if (!arena) return point;
  point.x = Math.max(arena.x, Math.min(arena.x + arena.w, point.x));
  point.y = Math.max(arena.y, Math.min(arena.y + arena.h, point.y));
  return point;
}

/**
 * Executa UM efeito sobre uma unidade.
 * ctx = { source, target, aim:{x,y}, arena, damage(target, amount, type) }
 * (o motor injeta o dano: takeDamage + feedback flutuante).
 */
export function applyEffect(effect, ctx) {
  if (!effect || effect.enabled === false) return null;
  const { source, target } = ctx;
  if (!target) return null;
  const duration = Math.max(0, num(effect.duration, 0));

  switch (effect.type) {
    case "damage": {
      const amount = Math.max(0, num(effect.amount, 0)) +
        Math.max(0, num(source?.attackDamage, 0)) * Math.max(0, num(effect.adRatio, 0));
      if (amount > 0) ctx.damage(target, amount, effect.damageType || "MAGIC_DAMAGE");
      return { type: "damage", amount };
    }
    case "dot": {
      target.dot = {
        dps: Math.max(0, num(effect.dps, 0)),
        remaining: duration,
        interval: Math.max(0.1, num(effect.interval, 0.5)),
        tick: 0,
        damageType: effect.damageType || "MAGIC_DAMAGE",
        source: ctx.source || null,
      };
      return { type: "dot", duration };
    }
    case "stun":
      target.stunTimer = Math.max(num(target.stunTimer, 0), duration);
      return { type: "stun", duration };
    case "root":
      target.rootTimer = Math.max(num(target.rootTimer, 0), duration);
      return { type: "root", duration };
    case "silence":
      target.silenceTimer = Math.max(num(target.silenceTimer, 0), duration);
      return { type: "silence", duration };
    case "disarm":
      target.disarmTimer = Math.max(num(target.disarmTimer, 0), duration);
      return { type: "disarm", duration };
    case "slow": {
      const intensity = Math.min(1, Math.max(0.05, num(effect.intensity, 0.5)));
      target.debuffMoveSpeed = intensity;
      target.debuffMoveSpeedTimer = Math.max(num(target.debuffMoveSpeedTimer, 0), duration);
      return { type: "slow", intensity, duration };
    }
    case "cripple": {
      const intensity = Math.min(1, Math.max(0.05, num(effect.intensity, 0.7)));
      target.debuffAttackSpeed = intensity;
      target.debuffAttackSpeedTimer = Math.max(num(target.debuffAttackSpeedTimer, 0), duration);
      return { type: "cripple", intensity, duration };
    }
    case "knockback":
    case "pull": {
      const distance = Math.max(0, num(effect.distance, 0));
      if (!source || distance <= 0) return null;
      const dx = target.x - source.x;
      const dy = target.y - source.y;
      const len = Math.hypot(dx, dy) || 1;
      const sign = effect.type === "knockback" ? 1 : -1;
      target.knockState = {
        dirX: (dx / len) * sign,
        dirY: (dy / len) * sign,
        remaining: distance,
        speed: 1400,
      };
      return { type: effect.type, distance };
    }
    case "dash":
    case "blink": {
      const distance = Math.max(0, num(effect.distance, 0));
      if (!source || distance <= 0) return null;
      const aim = ctx.aim || source;
      let dx = aim.x - source.x;
      let dy = aim.y - source.y;
      const len = Math.hypot(dx, dy);
      if (len < 0.001 && source.facing) { dx = source.facing.x; dy = source.facing.y; }
      const dirLen = Math.hypot(dx, dy) || 1;
      const travel = Math.min(distance, len || distance);
      if (effect.type === "blink") {
        source.x += (dx / dirLen) * travel;
        source.y += (dy / dirLen) * travel;
        clampToArena(source, ctx.arena);
      } else {
        source.dashState = {
          dirX: dx / dirLen,
          dirY: dy / dirLen,
          remaining: travel,
          speed: Math.max(100, num(effect.speed, 1600)),
        };
      }
      return { type: effect.type, distance: travel };
    }
    case "shield": {
      const value = Math.max(0, num(effect.amount, 0)) +
        Math.max(0, num(target.maxHp, 0)) * Math.max(0, num(effect.percent, 0));
      if (value <= 0) return null;
      target.shield = Math.max(num(target.shield, 0), value);
      target.shieldTimer = duration > 0 ? Math.max(num(target.shieldTimer, 0), duration) : 0;
      return { type: "shield", amount: value, duration };
    }
    case "heal": {
      const value = Math.max(0, num(effect.amount, 0)) +
        Math.max(0, num(target.maxHp, 0)) * Math.max(0, num(effect.percent, 0));
      if (value <= 0 || !target.alive) return null;
      target.hp = Math.min(num(target.maxHp, 0), num(target.hp, 0) + value);
      return { type: "heal", amount: value };
    }
    case "buffAttackSpeed": {
      const intensity = Math.max(0.1, num(effect.intensity, 1.3));
      target.buffAttackSpeed = intensity;
      target.buffAttackSpeedTimer = Math.max(num(target.buffAttackSpeedTimer, 0), duration);
      return { type: "buffAttackSpeed", intensity, duration };
    }
    case "buffMoveSpeed": {
      const intensity = Math.max(0.1, num(effect.intensity, 1.3));
      target.buffMoveSpeed = intensity;
      target.buffMoveSpeedTimer = Math.max(num(target.buffMoveSpeedTimer, 0), duration);
      return { type: "buffMoveSpeed", intensity, duration };
    }
    case "buffDamage": {
      const intensity = Math.max(0.1, num(effect.intensity, 1.3));
      target.buffDamage = intensity;
      target.buffTimer = Math.max(num(target.buffTimer, 0), duration);
      return { type: "buffDamage", intensity, duration };
    }
    case "buffRange": {
      const intensity = Math.max(0.1, num(effect.intensity, 1.3));
      if (target._baseAttackRange === undefined) target._baseAttackRange = target.attackRange;
      target.attackRange = Math.floor(target._baseAttackRange * intensity);
      target.buffRangeTimer = Math.max(num(target.buffRangeTimer, 0), duration);
      return { type: "buffRange", intensity, duration };
    }
    case "buffVamp": {
      const intensity = Math.max(0, num(effect.intensity, 0.2));
      target.buffVamp = intensity;
      target.buffVampTimer = Math.max(num(target.buffVampTimer, 0), duration);
      return { type: "buffVamp", intensity, duration };
    }
    case "summon": {
      // O motor (World) é responsável por instanciar a unidade invocada.
      if (ctx.world) {
        ctx.world.addSummon({
          source: ctx.source,
          duration: num(effect.duration, 0),
          hp: num(effect.hp, 300),
          attackDamage: num(effect.attackDamage, 40),
          attackRange: num(effect.attackRange, 200),
          moveSpeed: num(effect.moveSpeed, 280),
          attackPeriod: num(effect.attackPeriod, 1.2),
          radius: num(effect.radius, 35),
          x: ctx.source.x,
          y: ctx.source.y,
          team: ctx.source.team,
        });
      }
      return { type: "summon", duration: num(effect.duration, 0) };
    }
    case "trap": {
      // O motor (World) é responsável por colocar a armadilha.
      if (ctx.world) {
        ctx.world.addTrap({
          source: ctx.source,
          x: (ctx.aim && ctx.aim.x != null) ? ctx.aim.x : ctx.source.x,
          y: (ctx.aim && ctx.aim.y != null) ? ctx.aim.y : ctx.source.y,
          duration: num(effect.duration, 60),
          triggerRadius: num(effect.triggerRadius, 120),
          damage: num(effect.damage, 80),
          effectType: effect.effectType || "none",
          effectDuration: num(effect.effectDuration, 1.5),
          effectIntensity: num(effect.effectIntensity, 0.5),
        });
      }
      return { type: "trap", duration: num(effect.duration, 60) };
    }
    case "channel": {
      // Canalização: o motor (unit.js / combat.js) controla o estado do caster.
      const channelTime = num(effect.channelTime, 2);
      if (ctx.source) {
        ctx.source.channeling = true;
        ctx.source.channelTimer = channelTime;
        ctx.source.channelInterruptible = num(effect.interruptible, 1) !== 0;
        ctx.source.channelEffects = (Array.isArray(effect.channelEffects) ? effect.channelEffects : []);
      }
      return { type: "channel", duration: channelTime };
    }
    default:
      return null;
  }
}

/** Aplica uma lista de efeitos (a ordem do editor é a ordem de execução). */
export function applyEffects(effects, ctx) {
  const results = [];
  if (!Array.isArray(effects)) return results;
  for (const effect of effects) {
    if (!effect || effect.enabled === false) continue;
    const result = applyEffect(effect, ctx);
    if (result) results.push(result);
  }
  return results;
}

/**
 * Decai status, escudo, DoT e move dash/recuo de UMA unidade.
 * ctx = { arena, damage(unit, amount, type, source) } — o motor fornece o dano.
 * Chamado por Unit.tickTimers.
 */
export function tickStatuses(unit, dt, ctx = {}) {
  if (!unit) return;
  if (unit.alive === false) {
    clearStatuses(unit);
    return;
  }
  for (const key of ["stunTimer", "rootTimer", "silenceTimer", "disarmTimer"]) {
    if (unit[key] > 0) unit[key] = Math.max(0, unit[key] - dt);
  }
  if (unit.shieldTimer > 0) {
    unit.shieldTimer = Math.max(0, unit.shieldTimer - dt);
    if (unit.shieldTimer === 0) unit.shield = 0;
  }
  if (unit.dot) {
    unit.dot.remaining -= dt;
    unit.dot.tick -= dt;
    if (unit.dot.tick <= 0 && unit.dot.remaining > 0) {
      unit.dot.tick += unit.dot.interval;
      const tickDamage = unit.dot.dps * unit.dot.interval;
      if (tickDamage > 0 && ctx.damage) {
        ctx.damage(unit, tickDamage, unit.dot.damageType || "MAGIC_DAMAGE", unit.dot.source);
      }
    }
    if (unit.dot.remaining <= 0) unit.dot = null;
  }
  for (const key of ["dashState", "knockState"]) {
    const state = unit[key];
    if (!state) continue;
    const step = state.speed * dt;
    const move = Math.min(state.remaining, step);
    unit.x += state.dirX * move;
    unit.y += state.dirY * move;
    state.remaining -= move;
    if (ctx.arena) clampToArena(unit, ctx.arena);
    if (state.remaining <= 0) unit[key] = null;
  }
}

/** Impedido de se mover (stun/root/dash/recuo)? */
export function isMovementBlocked(unit) {
  return !!unit && (unit.stunTimer > 0 || unit.rootTimer > 0 || !!unit.dashState || !!unit.knockState);
}

/** Impedido de atacar (stun/disarm)? */
export function isAttackBlocked(unit) {
  return !!unit && (unit.stunTimer > 0 || unit.disarmTimer > 0);
}

/** Impedido de conjurar (stun/silence)? */
export function isCastBlocked(unit) {
  return !!unit && (unit.stunTimer > 0 || unit.silenceTimer > 0);
}
