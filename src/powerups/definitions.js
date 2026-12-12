/**
 * Normalização dos power-ups persistidos pelo game-server.
 *
 * O CMS usa IDs canônicos (atkSpeed, movSpeed, ...), enquanto as classes
 * antigas e o simulador online usavam IDs com hífen. Esta camada mantém uma
 * única representação e preserva os campos legados (multiplier, hpPercent,
 * lifesteal) sem obrigar o administrador a conhecer JSON.
 */

const TYPE_ALIASES = {
  heal: "heal",
  cura: "heal",
  atkspeed: "atkSpeed",
  "atk-speed": "atkSpeed",
  attackspeed: "atkSpeed",
  movspeed: "movSpeed",
  "mov-speed": "movSpeed",
  movementspeed: "movSpeed",
  vamp: "vamp",
  vampirism: "vamp",
  lifesteal: "vamp",
  range: "range",
  alcance: "range",
  atkspeednerf: "atkSpeedNerf",
  "atk-speed-nerf": "atkSpeedNerf",
  movspeednerf: "movSpeedNerf",
  "mov-speed-nerf": "movSpeedNerf",
};

export const POWERUP_TYPES = ["heal", "atkSpeed", "movSpeed", "vamp", "range", "atkSpeedNerf", "movSpeedNerf"];

const TYPE_META = {
  heal: { name: "Cura", icon: "❤", color: "#ff4d6a", intensity: 0.25, duration: 0 },
  atkSpeed: { name: "Vel. Ataque", icon: "⚡", color: "#4ea1ff", intensity: 1.5, duration: 8 },
  movSpeed: { name: "Vel. Mov.", icon: "👟", color: "#46d39a", intensity: 1.4, duration: 8 },
  vamp: { name: "Vampirismo", icon: "🩸", color: "#d84dff", intensity: 0.2, duration: 8 },
  range: { name: "Alcance", icon: "🎯", color: "#ffd27a", intensity: 1.35, duration: 8 },
  atkSpeedNerf: { name: "Nerf Vel. Ataque", icon: "⚡↓", color: "#ff5f6d", intensity: 0.8, duration: 5 },
  movSpeedNerf: { name: "Nerf Vel. Mov.", icon: "👟↓", color: "#7c6cff", intensity: 0.7, duration: 5 },
};

function finiteNumber(value, fallback) {
  const number = Number(value);
  return Number.isFinite(number) ? number : fallback;
}

export function canonicalPowerupType(value) {
  const key = String(value || "").trim().toLowerCase().replace(/\s+/g, "");
  return TYPE_ALIASES[key] || "";
}

/** Converte uma linha de /api/powerups em uma definição jogável. */
export function normalizePowerupDefinition(entry) {
  const source = entry?.data && typeof entry.data === "object" ? entry.data : (entry || {});
  const type = canonicalPowerupType(source.type || source.effect || source.id);
  const meta = TYPE_META[type] || TYPE_META.heal;
  const legacyIntensity = type === "heal"
    ? source.hpPercent
    : type === "vamp"
      ? source.lifesteal
      : source.multiplier;
  const intensity = finiteNumber(source.intensity ?? legacyIntensity, meta.intensity);
  const duration = Math.max(0, finiteNumber(source.duration, meta.duration));

  return {
    id: String(source.id || type || meta.name).trim(),
    type: type || "heal",
    name: String(source.name || entry?.name || meta.name),
    icon: String(source.icon || meta.icon),
    color: String(source.color || meta.color),
    intensity,
    duration,
    cooldown: Math.max(0, finiteNumber(source.cooldown, 0)),
    rarity: String(source.rarity || "common"),
    cost: Math.max(0, finiteNumber(source.cost, 0)),
    category: String(source.category || "utility"),
    description: String(source.description || ""),
    enabled: source.enabled !== false && source.active !== false,
  };
}

export function normalizePowerupDefinitions(entries) {
  if (!Array.isArray(entries)) return [];
  return entries
    .map(normalizePowerupDefinition)
    .filter((definition) => definition.enabled && POWERUP_TYPES.includes(definition.type));
}

export const FALLBACK_POWERUP_DEFINITIONS = POWERUP_TYPES.map((type) => {
  const meta = TYPE_META[type];
  return {
    id: type,
    type,
    name: meta.name,
    icon: meta.icon,
    color: meta.color,
    intensity: meta.intensity,
    duration: meta.duration,
    cooldown: 0,
    rarity: "common",
    cost: 0,
    category: "utility",
    description: "",
    enabled: true,
  };
});
