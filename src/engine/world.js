import { clamp } from "../core/math.js";

/** A simple auto-attack missile. */
export class Projectile {
  constructor(spec) {
    Object.assign(this, {
      x: 0,
      y: 0,
      dirX: 1,
      dirY: 0,
      speed: 1400,
      damage: 50,
      owner: null,
      team: "player",
      target: null,
      color: "#ffe08a",
      width: 16,
      dead: false,
    }, spec);
    this.traveled = 0;
    this.maxTravel = 3000;
  }

  update(dt, units, onHit) {
    if (this.dead) return;
    // Homing frágil (LoL-like): se há alvo designado, persegue; se o alvo morrer, o projétil fizzle.
    if (this.target) {
      if (!this.target.alive) { this.dead = true; return; }
      const dx = this.target.x - this.x; const dy = this.target.y - this.y;
      const d = Math.hypot(dx, dy) || 1;
      this.dirX = dx / d; this.dirY = dy / d;
    }
    const step = this.speed * dt;
    this.x += this.dirX * step;
    this.y += this.dirY * step;
    this.traveled += step;

    for (const unit of units) {
      if (!unit.alive || unit.team === this.team) continue;
      if (this.target && unit !== this.target) continue; // homing: só acerta o alvo designado
      if (Math.hypot(unit.x - this.x, unit.y - this.y) <= unit.radius + this.width) {
        this.dead = true;
        onHit(unit, this);
        return;
      }
    }
    if (this.traveled >= this.maxTravel) this.dead = true;
  }
}

/**
 * The simulation state of a drill: entities, projectiles, feedback effects and
 * the arena the player moves inside.
 */
export class World {
  constructor(arena = { x: 0, y: 0, w: 2800, h: 1800 }) {
    this.arena = arena;
    this.units = [];
    this.skillshots = [];
    this.projectiles = [];
    this.effects = [];
    this.time = 0;
  }

  add(unit) {
    this.units.push(unit);
    return unit;
  }

  remove(unit) {
    const idx = this.units.indexOf(unit);
    if (idx >= 0) this.units.splice(idx, 1);
  }

  addSkillshot(shot) {
    this.skillshots.push(shot);
    return shot;
  }

  addProjectile(proj) {
    this.projectiles.push(proj);
    return proj;
  }

  /** Floating combat text / expanding ring feedback. */
  effect(kind, x, y, opts = {}) {
    this.effects.push({
      kind,
      x,
      y,
      life: 0,
      maxLife: opts.duration ?? 0.8,
      text: opts.text ?? "",
      color: opts.color ?? "#ffffff",
      radius: opts.radius ?? 0,
      grow: opts.grow ?? 0,
    });
  }

  team(team) {
    return this.units.filter((u) => u.team === team);
  }

  /** Units of `team` that are still alive. */
  living(team) {
    return this.units.filter((u) => u.team === team && u.alive);
  }

  /** Closest living unit to (x, y) within maxRange, optionally filtered. */
  nearest(x, y, maxRange = Infinity, filter = null) {
    let best = null;
    let bestDist = maxRange;
    for (const unit of this.units) {
      if (!unit || !unit.alive) continue;
      if (filter && !filter(unit)) continue;
      const d = Math.hypot(unit.x - x, unit.y - y);
      if (d < bestDist) {
        bestDist = d;
        best = unit;
      }
    }
    return best;
  }

  update(dt) {
    this.time += dt;

    for (const shot of this.skillshots) {
      if (!shot) continue;
      const outcome = shot.update(dt, this.units, (unit, source) => this.onSkillshotHit(unit, source));
      if (outcome) try { this.onSkillshotResolved?.(shot, outcome); } catch {}
    }
    this.skillshots = this.skillshots.filter((s) => s && !s.dead);

    for (const proj of this.projectiles) {
      if (!proj) continue;
      proj.update(dt, this.units, (unit, source) => this.onProjectileHit(unit, source));
    }
    this.projectiles = this.projectiles.filter((p) => p && !p.dead);

    // Check for unit deaths
    for (const unit of this.units) {
      if (!unit) continue;
      if (unit.deadChecked) continue;
      if (!unit.alive) {
        unit.deadChecked = true;
        try {
          this.onDeath?.(unit, unit.lastDamageFrom);
        } catch (e) {
          console.error('onDeath error', e);
        }
      }
    }

    for (const effect of this.effects) {
      effect.life += dt;
      if (effect.kind === "ring") effect.radius += effect.grow * dt;
    }
    this.effects = this.effects.filter((e) => e.life < e.maxLife);
  }

  onSkillshotHit(unit, shot) {
    if (!unit || !shot) return;
    unit.takeDamage(shot.damage, this.time, shot.owner, shot.spell?.damageType || "MAGIC_DAMAGE");
    this.effect("text", unit.x, unit.y - unit.radius, {
      text: `-${Math.round(shot.damage)}`,
      color: "#ff7b86",
      duration: 0.9,
    });
    try { this.onDamage?.(unit, shot.damage, shot.owner || shot); } catch {}
  }

  onProjectileHit(unit, proj) {
    if (!unit || !proj) return;
    const owner = proj.owner;
    unit.takeDamage(proj.damage, this.time, owner, proj.damageType || "PHYSICAL_DAMAGE");
    if (proj.passiveBurn > 0) unit.takeDamage(proj.passiveBurn, this.time, owner, "MAGIC_DAMAGE");
    const lifesteal = (owner?.lifesteal || 0) + (owner?.buffVampTimer > 0 ? (owner.buffVamp || 0) : 0);
    if (owner && owner.alive && lifesteal > 0) {
      owner.hp = Math.min(owner.maxHp, owner.hp + proj.damage * lifesteal);
    }
    this.effect("text", unit.x, unit.y - unit.radius, {
      text: `-${Math.round(proj.damage)}`,
      color: "#ffd27a",
      duration: 0.8,
    });
    try { this.onDamage?.(unit, proj.damage, proj.owner || proj); } catch {}
  }

  /** Keep every unit inside the arena. */
  clampUnits() {
    const a = this.arena;
    for (const unit of this.units) {
      unit.x = clamp(unit.x, a.x + unit.radius, a.x + a.w - unit.radius);
      unit.y = clamp(unit.y, a.y + unit.radius, a.y + a.h - unit.radius);
    }
  }

  /** Soft separation so bodies do not stack on top of each other. */
  separate(push = 0.35) {
    const units = this.units;
    for (let i = 0; i < units.length; i++) {
      const a = units[i];
      if (!a.alive) continue;
      for (let j = i + 1; j < units.length; j++) {
        const b = units[j];
        if (!b.alive) continue;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const min = a.radius + b.radius;
        const d = Math.hypot(dx, dy);
        if (d > 0 && d < min) {
          const overlap = (min - d) * push;
          const nx = dx / d;
          const ny = dy / d;
          a.x -= nx * overlap * 0.5;
          a.y -= ny * overlap * 0.5;
          b.x += nx * overlap * 0.5;
          b.y += ny * overlap * 0.5;
        }
      }
    }
  }
}
