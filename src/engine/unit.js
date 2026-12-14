import { clamp, norm } from "../core/math.js";
import { resolveAttackPeriod, resolveAttackCast } from "./attack-timing.js";
import {
  initStatusFields,
  clearStatuses,
  tickStatuses,
  applyEffects,
  isAttackBlocked,
  isMovementBlocked,
  isCastBlocked,
  normalizeSpell,
} from "./effects.js";

let nextId = 1;

/**
 * A combat entity. Champions, minions and training dummies are all units;
 * they differ by which fields are populated, not by their type.
 */
export class Unit {
  constructor(opts = {}) {
    this.id = nextId++;
    this.name = opts.name || "unit";
    this.team = opts.team || "enemy"; // player | enemy | ally
    this.x = opts.x || 0;
    this.y = opts.y || 0;
    this.radius = opts.radius ?? 65;
    this.maxHp = opts.hp ?? 600;
    this.hp = this.maxHp;
    this.moveSpeed = opts.moveSpeed ?? 325;
    this.attackRange = opts.attackRange ?? 550;
    this.attackPeriod = opts.attackPeriod ?? 1.0;
    this.attackCast = opts.attackCast ?? 0.25;
    this.attackDamage = opts.attackDamage ?? 60;
    this.projectileSpeed = opts.projectileSpeed ?? 1400;
    this.isMelee = opts.isMelee ?? false;
    this.armor = opts.armor ?? 30;
    this.magicResistance = opts.magicResistance ?? 30;
    // Fidelidade MVP (LoL-like): mana, CDR, crit, lifesteal, regen
    this.maxMana = opts.mana ?? 0;
    this.mana = this.maxMana;
    this.manaRegen = opts.manaRegen ?? 0;
    this.abilityHaste = opts.abilityHaste ?? 0; // 0 = sem haste; reduz cooldowns
    this.criticalChance = opts.criticalChance ?? 0; // 0..1
    this.criticalDamage = opts.criticalDamage ?? 1.75;
    this.lifesteal = opts.lifesteal ?? 0; // fração de dano físico curada
    this.healthRegen = opts.healthRegen ?? 0; // hp/seg
    this.items = []; // itens equipados (dados da Engine/ItemRegistry)
    // Radius used by skillshot hit tests. Gameplay radius is 65 in League
    // units; the player gets a slightly smaller one so a committed dodge is
    // rewarded instead of feeling arbitrary.
    this.hitRadius = opts.hitRadius ?? this.radius;

    // Combat state
    this.alive = true;
    this.casting = 0; // remaining windup: movement is locked while > 0
    this.attackTimer = 0; // time until the next attack may start
    this.pendingTarget = null; // unit the current windup will strike
    this.pendingHit = false; // melee windup resolved already?
    this.attackSerial = 0; // quantos ataques este campeão já iniciou (UI/mobile)
    this.moveTarget = null; // ground order
    this.lastDamageAt = -99;
    this.hitFlash = 0;
    this.facing = { x: 1, y: 0 };
    this.deadChecked = false;
    this.invulnerableUntil = 0; // timestamp until which unit is invulnerable
    this.buffVamp = 0;
    this.buffVampTimer = 0;
    this.buffAttackSpeed = 1;
    this.buffAttackSpeedTimer = 0;
    this.buffMoveSpeed = 1;
    this.buffMoveSpeedTimer = 0;
    this.buffRangeTimer = 0;
    this.debuffAttackSpeed = 1;
    this.debuffAttackSpeedTimer = 0;
    this.debuffMoveSpeed = 1;
    this.debuffMoveSpeedTimer = 0;
    // Canalização (Fase 2 do catálogo): exige ficar parado durante o canal.
    this.channeling = false;
    this.channelTimer = 0;
    this.channelInterruptible = true;
    this.channelEffects = [];
    // Status de efeitos de habilidade (Fase 1 do catálogo): CC, escudo,
    // DoT e deslocamento forçado (dash/knockback).
    initStatusFields(this);
    this._clock = 0; // relógio próprio para DoT/feedback sem depender do world
  }

  get busy() {
    return this.casting > 0;
  }

  /** Distance to another unit, edge to edge. */
  distanceTo(other) {
    return Math.hypot(other.x - this.x, other.y - this.y) - this.radius - other.radius;
  }

  /** Can this unit start an attack right now? */
  canAttack() {
    return this.alive && this.casting <= 0 && this.attackTimer <= 0 && !isAttackBlocked(this) && !this.channeling;
  }

  /**
   * Begin an attack. Returns true when the swing actually started.
   * The windup locks movement, exactly like a real auto-attack.
   */
  startAttack(target) {
    if (!this.canAttack() || !target || !target.alive) return false;
    this.pendingTarget = target;
    this.casting = this.attackCast;
    // buffAttackSpeed > 1 reduz o tempo entre ataques (ataque mais rápido);
    // debuffAttackSpeed < 1 aumenta o tempo (nerf de velocidade de ataque).
    this.attackTimer = this.attackPeriod / ((this.buffAttackSpeed || 1) * (this.debuffAttackSpeed || 1));
    this.pendingHit = false;
    this.attackSerial = (this.attackSerial || 0) + 1;
    return true;
  }

  /** Cancel a windup (used when the target dies mid-swing). */
  cancelAttack() {
    this.pendingTarget = null;
    this.casting = 0;
    this.pendingHit = false;
  }

  /**
   * Advance timers. Returns the target that just finished its windup, if any
   * (the caller resolves damage and spawns projectiles).
   */
  tickTimers(dt) {
    if (!this.alive) {
      this.pendingTarget = null;
      this.casting = 0;
      this.attackTimer = 0;
      clearStatuses(this);
      return null;
    }
    this._clock = (this._clock || 0) + dt;
    let resolved = null;
    if (this.attackTimer > 0) this.attackTimer = Math.max(0, this.attackTimer - dt);
    if (this.casting > 0) {
      this.casting = Math.max(0, this.casting - dt);
      if (this.casting === 0 && this.pendingTarget) {
        if (this.pendingTarget.alive) {
          resolved = this.pendingTarget;
          this.pendingHit = true;
        } else {
          this.pendingTarget = null;
        }
      }
    }
    // Regeneração de vida/mana (LoL-like): fora de combate o regen é cheio aqui por simplicidade.
    if (this.alive && this.healthRegen > 0 && this.hp < this.maxHp) {
      this.hp = Math.min(this.maxHp, this.hp + this.healthRegen * dt);
    }
    if (this.alive && this.manaRegen > 0 && this.mana < this.maxMana) {
      this.mana = Math.min(this.maxMana, this.mana + this.manaRegen * dt);
    }
    // Deacai buffs temporários de power-up
    if (this.buffAttackSpeedTimer > 0) {
      this.buffAttackSpeedTimer = Math.max(0, this.buffAttackSpeedTimer - dt);
      if (this.buffAttackSpeedTimer === 0) this.buffAttackSpeed = 1;
    }
    if (this.buffMoveSpeedTimer > 0) {
      this.buffMoveSpeedTimer = Math.max(0, this.buffMoveSpeedTimer - dt);
      if (this.buffMoveSpeedTimer === 0) this.buffMoveSpeed = 1;
    }
    if (this.buffRangeTimer > 0) {
      this.buffRangeTimer = Math.max(0, this.buffRangeTimer - dt);
      if (this.buffRangeTimer === 0 && this._baseAttackRange !== undefined) {
        this.attackRange = this._baseAttackRange;
        this._baseAttackRange = undefined;
      }
    }
    if (this.buffVampTimer > 0) {
      this.buffVampTimer = Math.max(0, this.buffVampTimer - dt);
      if (this.buffVampTimer === 0) this.buffVamp = 0;
    }
    if (this.debuffAttackSpeedTimer > 0) {
      this.debuffAttackSpeedTimer = Math.max(0, this.debuffAttackSpeedTimer - dt);
      if (this.debuffAttackSpeedTimer === 0) this.debuffAttackSpeed = 1;
    }
    if (this.debuffMoveSpeedTimer > 0) {
      this.debuffMoveSpeedTimer = Math.max(0, this.debuffMoveSpeedTimer - dt);
      if (this.debuffMoveSpeedTimer === 0) this.debuffMoveSpeed = 1;
    }
    if (this.hitFlash > 0) this.hitFlash = Math.max(0, this.hitFlash - dt);
    // Status de efeitos (Fase 1): CC, escudo, DoT, dash e deslocamento forçado.
    // O movimento forçado é aplicado aqui (ignora o trava-movimento do windup).
    tickStatuses(this, dt, {
      arena: null,
      damage: (unit, amount, type, source) =>
        unit.takeDamage(amount, unit._clock || 0, source || this, type),
    });

    // Canalização (Fase 2): decrementa o timer; se chegar a 0, dispara os
    // efeitos do canal. Se levar CC ou se mover (e for interrompível), cancela.
    if (this.channeling) {
      const moving = Math.hypot(this.x - (this._lastX ?? this.x), this.y - (this._lastY ?? this.y)) > 0.5;
      this._lastX = this.x;
      this._lastY = this.y;
      if ((this.channelInterruptible && (isCastBlocked(this) || isMovementBlocked(this) || moving))) {
        this.channeling = false;
        this.channelTimer = 0;
        this.channelEffects = [];
      } else {
        this.channelTimer = Math.max(0, this.channelTimer - dt);
        if (this.channelTimer <= 0) {
          this.channeling = false;
          const ctx = {
            source: this,
            target: this,
            aim: { x: this.x, y: this.y },
            arena: null,
            damage: (unit, amount, type, src) => unit.takeDamage(amount, this._clock || 0, src || this, type),
            world: this.world,
          };
          applyEffects(this.channelEffects || [], ctx);
          this.channelEffects = [];
        }
      }
    }
    return resolved;
  }

  /**
   * Move towards a point, honouring the windup lock.
   * Returns true when the unit actually moved.
   */
  moveToward(tx, ty, dt, speedScale = 1) {
    if (this.casting > 0 || this.channeling) return false;
    if (isMovementBlocked(this)) return false; // stun/root/dash/recuo
    const d = norm(tx - this.x, ty - this.y);
    if (d.x === 0 && d.y === 0) return false;
    const speed = this.moveSpeed * speedScale * (this.buffMoveSpeed || 1) * (this.debuffMoveSpeed || 1);
    const step = speed * dt;
    this.x += d.x * step;
    this.y += d.y * step;
    this.facing = d;
    return true;
  }

  /** Move along an arbitrary normalised direction. */
  moveDirection(dx, dy, dt, speedScale = 1) {
    if (this.casting > 0 || this.channeling) return false;
    if (isMovementBlocked(this)) return false; // stun/root/dash/recuo
    const d = norm(dx, dy);
    if (d.x === 0 && d.y === 0) return false;
    const step = this.moveSpeed * speedScale * (this.buffMoveSpeed || 1) * (this.debuffMoveSpeed || 1) * dt;
    this.x += d.x * step;
    this.y += d.y * step;
    this.facing = d;
    return true;
  }

  /** Face a point without moving. */
  faceTowards(x, y) {
    const d = norm(x - this.x, y - this.y);
    if (d.x || d.y) this.facing = d;
  }

  takeDamage(amount, now, source, damageType = "PHYSICAL_DAMAGE") {
    if (now < (this.invulnerableUntil || 0)) return this.hp;
    if (!this.alive) return this.hp;
    // Fórmula de mitigação do LoL: físico usa armor, mágico usa MR, verdadeiro não mitiga.
    const mitigate = (raw, resist) => raw * 100 / (100 + Math.max(0, resist));
    let effective = damageType === "TRUE_DAMAGE" ? amount : mitigate(amount, damageType === "MAGIC_DAMAGE" ? (this.magicResistance ?? 0) : (this.armor ?? 0));
    // Escudo absorve o dano já mitigado (LoL-like) antes de reduzir a vida.
    if (this.shield > 0) {
      const absorbed = Math.min(this.shield, effective);
      this.shield -= absorbed;
      effective -= absorbed;
      if (this.shield <= 0) { this.shield = 0; this.shieldTimer = 0; }
    }
    this.hp = Math.max(0, this.hp - effective);
    this.hitFlash = 0.18;
    this.lastDamageAt = now;
    this.lastDamageFrom = source;
    if (this.hp <= 0) { this.alive = false; clearStatuses(this); }
    return this.hp;
  }

  /** Rola crítico (0..1) e retorna o multiplicador aplicado. */
  rollCrit(rng = Math.random) {
    return rng() < (this.criticalChance || 0) ? (this.criticalDamage || 1.75) : 1;
  }

  /** Aplica itens equipados: bônus aditivos de stats (dados da Engine). */
  applyItems(items = []) {
    for (const item of items) {
      const s = item?.stats || {};
      if (s.attackDamage) this.attackDamage += s.attackDamage;
      if (s.attackSpeed) this.attackPeriod = Math.max(0.2, this.attackPeriod / (1 + s.attackSpeed));
      if (s.movementSpeed) this.moveSpeed += s.movementSpeed;
      if (s.health) { this.maxHp += s.health; this.hp += s.health; }
      if (s.armor) this.armor += s.armor;
      if (s.magicResistance) this.magicResistance += s.magicResistance;
      if (s.lifesteal) this.lifesteal = (this.lifesteal || 0) + s.lifesteal;
      if (s.criticalChance) this.criticalChance = Math.min(1, (this.criticalChance || 0) + s.criticalChance);
      if (s.abilityHaste) this.abilityHaste = (this.abilityHaste || 0) + s.abilityHaste;
      if (s.mana) { this.maxMana += s.mana; this.mana += s.mana; }
    }
    this.items = [...this.items, ...items];
  }

  /** Effective distance from this unit's centre to a target centre. */
  reachTo(target) {
    return Math.hypot(target.x - this.x, target.y - this.y);
  }

  /** Can this unit reach the target with its next attack? */
  inAttackRange(target) {
    return this.reachTo(target) <= this.attackRange;
  }

  /** True when the target sits inside this unit's threat radius. */
  threatens(target) {
    return this.reachTo(target) <= this.attackRange;
  }
}

/**
 * A champion is a unit plus the real game data: skills, portraits and the
 * per-skill geometry used by the dodge drills.
 */
export class Champion extends Unit {
  constructor(data, opts = {}) {
    const stats = data.stats || {};
    const mult = opts.multipliers || {};
    // attackPeriod deriva de attackSpeed (valor editado no /admin do servidor)
    // quando o registro vier sem período; windup nunca excede o intervalo.
    const basePeriod = opts.attackPeriod ?? resolveAttackPeriod(stats);
    const attackPeriod = basePeriod * (mult.attackSpeed || 1);
    const attackCast = Math.min(
      (opts.attackCast ?? resolveAttackCast(stats, basePeriod)) * (mult.attackCastTime || 1),
      attackPeriod,
    );

    super({
      name: data.name || data.alias || "Champion",
      team: opts.team || "player",
      x: opts.x || 0,
      y: opts.y || 0,
      hp: (opts.hp ?? stats.health ?? 600) * (mult.health || 1),
      radius: opts.radius ?? 65,
      moveSpeed: (opts.moveSpeed ?? stats.movementSpeed ?? 325) * (mult.movementSpeed || 1),
      attackRange: (opts.attackRange ?? stats.attackRange ?? 550) * (mult.attackRange || 1),
      attackPeriod,
      attackCast,
      attackDamage: (opts.attackDamage ?? stats.attackDamage ?? 60) * (mult.attackDamage || 1),
      projectileSpeed: (opts.projectileSpeed ?? stats.projectileSpeed ?? 2000) * (mult.projectileSpeed || 1),
      isMelee: opts.isMelee ?? stats.isMelee ?? false,
      armor: (opts.armor ?? stats.armor ?? 30) * (mult.armor || 1),
    });
    this.data = data;
    this.alias = data.alias;
    this.icon = data.icon;
    this.skills = data.spells || [];
    this.spells = new Map();
    for (const spell of this.skills) {
      if (spell.slot !== "P") {
        // Normaliza para o modelo modular (effects[]): registros legados ganham
        // os efeitos que o motor antigo executava por código.
        this.spells.set(spell.slot, normalizeSpell(spell));
      }
    }
  }

  /** Difficulty scalar applied to enemy champions in a drill. */
  primarySkillshot() {
    const q = this.spells.get("Q");
    if (q && q.shape === "linear") return q;
    for (const spell of this.spells.values()) {
      if (spell.shape === "linear") return spell;
    }
    return null;
  }

  /** Difficulty scalar applied to enemy champions in a drill. */
  scaleDamage(factor) {
    this.attackDamage = this.data.stats.attackDamage * factor;
  }
}
