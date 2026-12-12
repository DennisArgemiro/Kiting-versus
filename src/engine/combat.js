/**
 * Combat — combate compartilhado entre todos os modos.
 *
 * `resolveAttack`  → ataque básico (melee direto ou projétil);
 * `castAbility`    → conjuração de Q/W/E/R com cooldown padrão;
 * `tickAbilities`  → decaimento de cooldowns e do buff ativo;
 * `updateEnemy`    → IA de posicionamento/ataque do sparring/bot.
 */
import { Projectile } from "./world.js";
import { skillshotFromSpell } from "./skillshot.js";
import { norm } from "../core/math.js";

const DEFAULT_COOLDOWNS = { Q: 4, W: 6, E: 8, R: 12 };

/** Resolve um ataque básico: melee aplica dano direto; ranged dispara projétil. */
export function resolveAttack(unit, world, target, onLanded) {
  if (!unit || !unit.alive || !target || !target.alive || !world) {
    onLanded?.(null);
    return;
  }
  // Crítico + dano final (o takeDamage aplica armor/MR).
  const critMult = typeof unit.rollCrit === "function" ? unit.rollCrit() : 1;
  const damage = unit.attackDamage * critMult;
  // Lifesteal: itens + buff temporário de Vampirismo curam parte do dano do AA.
  const healFromLifesteal = (dealt) => {
    const ls = (unit.lifesteal || 0) + (unit.buffVampTimer > 0 ? (unit.buffVamp || 0) : 0);
    if (ls > 0) unit.hp = Math.min(unit.maxHp, unit.hp + dealt * ls);
  };
  // Passiva de item (ex: Lâmina do Falcão onHitBurn) — dano extra mágico.
  const passiveBurn = (unit.items || []).reduce((acc, it) => {
    const eff = it?.passive?.effect;
    return (eff && eff.damage) ? acc + eff.damage : acc;
  }, 0);
  if (unit.isMelee) {
    target.takeDamage(damage, world.time, unit, "PHYSICAL_DAMAGE");
    if (passiveBurn > 0) target.takeDamage(passiveBurn, world.time, unit, "MAGIC_DAMAGE");
    healFromLifesteal(damage);
    world.effect("text", target.x, target.y - unit.radius, {
      text: `${critMult > 1 ? "CRIT " : ""}-${Math.round(damage)}`,
      color: critMult > 1 ? "#ff9f43" : "#ffd27a",
      duration: 0.75,
    });
    onLanded?.(target);
    return;
  }
  const dx = target.x - unit.x;
  const dy = target.y - unit.y;
  const d = norm(dx, dy);
  world.addProjectile(
    new Projectile({
      x: unit.x + d.x * unit.radius,
      y: unit.y + d.y * unit.radius,
      dirX: d.x,
      dirY: d.y,
      speed: unit.projectileSpeed,
      damage,
      target, // homing frágil: persegue o alvo; fizzle se ele morrer
      owner: unit,
      team: unit.team,
      damageType: "PHYSICAL_DAMAGE",
      passiveBurn,
      color: unit.team === "player" ? "#ffe08a" : "#ff9a8a",
      width: 18,
    }),
  );
  onLanded?.(target);
}

/** Has de habilidade -> multiplicador de cooldown (100 haste = 50% CD). */
export function hasteMult(unit) {
  const haste = unit?.abilityHaste || 0;
  return 100 / (100 + Math.max(0, haste));
}

/** Conjura a habilidade do slot com cooldown; mirada em (aimX, aimY). */
export function castAbility(player, slot, aimX, aimY, world) {
  const spell = player.spells.get(slot);
  if (!spell) return null;
  const baseCooldown = spell.cooldown ?? DEFAULT_COOLDOWNS[slot] ?? 6;
  const cooldown = baseCooldown * hasteMult(player);
  if ((player.abilityCooldowns[slot] ?? 0) > 0) return null;
  // Custo de mana (LoL-like): sem mana, não conjura.
  const cost = spell.cost ?? 0;
  if (cost > 0 && (player.mana ?? 0) < cost) return null;
  if (cost > 0) player.mana -= cost;

  player.abilityCooldowns[slot] = cooldown;
  player.attackTimer = Math.max(player.attackTimer, 0.25);

  if (spell.shape === "self") {
    player.hp = Math.min(player.maxHp, player.hp + player.maxHp * 0.2);
    player.buffTimer = 3.5;
    player.buffDamage = 1.45;
    world.effect("ring", player.x, player.y, {
      color: "#46d39a", radius: 30, grow: 220, duration: 0.6,
    });
    return spell;
  }

  // Conjurações direcionadas giram o campeão para o ponto mirado (como no LoL).
  if (typeof player.faceTowards === "function") player.faceTowards(aimX, aimY);

  // Usa player.team (não "player" fixo) para bots não se atingirem.
  const team = player.team || "player";

  if (spell.shape === "circle") {
    const shot = skillshotFromSpell(
      spell, player, aimX, aimY, team, player.attackDamage * 1.2,
    );
    shot.castTime = Math.min(shot.castTime, 0.15);
    world.addSkillshot(shot);
    return spell;
  }

  if (spell.shape === "cone") {
    const shot = skillshotFromSpell(
      spell, player, aimX, aimY, team, player.attackDamage * 1.1,
    );
    shot.castTime = Math.min(shot.castTime, 0.15);
    world.addSkillshot(shot);
    return spell;
  }

  const shot = skillshotFromSpell(
    spell, player, aimX, aimY, team, player.attackDamage * 1.1,
  );
  world.addSkillshot(shot);
  return spell;
}

/** Decai cooldowns de habilidades e o buff ativo do jogador. */
export function tickAbilities(player, dt) {
  for (const slot of ["Q", "W", "E", "R"]) {
    if ((player.abilityCooldowns[slot] ?? 0) > 0) {
      player.abilityCooldowns[slot] = Math.max(0, player.abilityCooldowns[slot] - dt);
    }
  }
  if (player.buffTimer > 0) {
    player.buffTimer = Math.max(0, player.buffTimer - dt);
    if (player.buffTimer === 0) player.buffDamage = 1;
  }
}

/**
 * IA de inimigo: mantém preferredRange do jogador, recua se estiver colado
 * (exceto melee) e ataca quando em alcance. `options.speedScale` ajusta
 * a velocidade de movimento.
 */
export function updateEnemy(enemy, world, player, dt, options = {}) {
  if (!enemy || !enemy.alive || !player || !player.alive) return;

  const behaviour = enemy.behaviour || "melee";
  const toPlayer = Math.hypot(player.x - enemy.x, player.y - enemy.y);
  enemy.faceTowards(player.x, player.y);

  const desired = enemy.preferredRange ?? (
    behaviour === "ranged" || behaviour === "caster"
      ? enemy.attackRange * 0.92
      : enemy.attackRange * 0.85
  );

  if (behaviour !== "stationary") {
    if (toPlayer > desired + 40) {
      enemy.moveToward(player.x, player.y, dt, options.speedScale ?? 1);
    } else if (toPlayer < desired - 160 && behaviour !== "melee") {
      enemy.moveDirection(-(player.x - enemy.x), -(player.y - enemy.y), dt, options.speedScale ?? 1);
    }
  }

  if (behaviour === "caster") return;

  if (enemy.attackRange > 0 && toPlayer <= enemy.attackRange * 0.98 && enemy.canAttack()) {
    enemy.startAttack(player);
  }
}
