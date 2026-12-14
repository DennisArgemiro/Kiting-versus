import { clamp } from "../core/math.js";
import { applyEffects } from "./effects.js";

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
    // Unidades invocadas e armadilhas (Fase 2 do catálogo).
    this.summons = [];
    this.traps = [];
    this.time = 0;
  }

  add(unit) {
    this.units.push(unit);
    return unit;
  }

  /** Fase 2: adiciona uma unidade invocada (pet/summon). */
  addSummon(spec) {
    const summon = {
      id: `sum-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      ownerRole: spec.source?.team || "player",
      team: spec.team || "player",
      x: spec.x, y: spec.y,
      radius: spec.radius || 35,
      hp: spec.hp || 300,
      maxHp: spec.hp || 300,
      attackDamage: spec.attackDamage || 40,
      attackRange: spec.attackRange || 200,
      moveSpeed: spec.moveSpeed || 280,
      attackPeriod: spec.attackPeriod || 1.2,
      attackTimer: 0,
      facing: spec.source?.facing || { x: 1, y: 0 },
      alive: true,
      lifeRemaining: spec.duration || 0,
      lastDamageFrom: null,
    };
    this.summons.push(summon);
    return summon;
  }

  /** Fase 2: coloca uma armadilha no ponto (x, y). */
  addTrap(spec) {
    const trap = {
      id: `trap-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      ownerRole: spec.source?.team || "player",
      team: spec.team || "player",
      x: spec.x, y: spec.y,
      radius: 30,
      lifeRemaining: spec.duration || 60,
      triggerRadius: spec.triggerRadius || 120,
      damage: spec.damage || 80,
      effectType: spec.effectType || "none",
      effectDuration: spec.effectDuration || 1.5,
      effectIntensity: spec.effectIntensity || 0.5,
      armed: true,
      triggered: false,
    };
    this.traps.push(trap);
    return trap;
  }

  remove(unit) {
    const idx = this.units.indexOf(unit);
    if (idx >= 0) this.units.splice(idx, 1);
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

    // Fase 2: atualiza unidades invocadas e armadilhas.
    this.updateSummons(dt);
    this.updateTraps(dt);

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
    if (shot.effectsOwned) {
      // Autoridade do editor (Fase 1): os efeitos anexados na conjuração
      // resolvem dano/CC/buffs; o campo `damage` legado fica de fora.
      const results = applyEffects(shot.effects, {
        source: shot.owner,
        target: unit,
        aim: { x: shot.headX ?? unit.x, y: shot.headY ?? unit.y },
        arena: this.arena,
        world: this,
        damage: (target, amount, type) => {
          target.takeDamage(amount, this.time, shot.owner, type);
          this.effect("text", target.x, target.y - target.radius, {
            text: `-${Math.round(amount)}`,
            color: "#ff7b86",
            duration: 0.9,
          });
          try { this.onDamage?.(target, amount, shot.owner || shot); } catch {}
        },
      });
      const dmg = results.find((r) => r.type === "damage");
      if (dmg) return;
      // Sem dano no hit: ainda assim avisa que algo aconteceu (CC/buff).
      if (results.length) {
        this.effect("text", unit.x, unit.y - unit.radius, {
          text: results.map((r) => r.type.toUpperCase()).join(" "),
          color: "#9be7ff",
          duration: 0.9,
        });
      }
      return;
    }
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

  /* ─────────── Fase 2: unidades invocadas e armadilhas ─────────── */

  /** Ciclo de vida dos summons: segue o dono, ataca inimigos próximos, expira por duração. */
  updateSummons(dt) {
    for (let i = this.summons.length - 1; i >= 0; i--) {
      const s = this.summons[i];
      if (!s || !s.alive) { this.summons.splice(i, 1); continue; }

      // Duração expirou.
      if (s.lifeRemaining > 0) {
        s.lifeRemaining -= dt;
        if (s.lifeRemaining <= 0) { s.alive = false; this.summons.splice(i, 1); continue; }
      }

      // Se o dono não existe mais, o summon some.
      const owner = this.units.find((u) => u.team === s.team && u.alive && (u.alias || u.name));
      if (!owner) { s.alive = false; this.summons.splice(i, 1); continue; }

      // Move-se em direção ao dono se estiver longe.
      const dToOwner = Math.hypot(owner.x - s.x, owner.y - s.y);
      if (dToOwner > 400) {
        const step = s.moveSpeed * dt;
        s.x += ((owner.x - s.x) / dToOwner) * step;
        s.y += ((owner.y - s.y) / dToOwner) * step;
        s.facing = { x: (owner.x - s.x) / dToOwner, y: (owner.y - s.y) / dToOwner };
      }

      // Procura inimigo próximo para atacar.
      const enemies = this.living(s.team === "player" ? "enemy" : "player");
      let target = null;
      let bestDist = Infinity;
      for (const e of enemies) {
        const d = Math.hypot(e.x - s.x, e.y - s.y);
        if (d <= s.attackRange && d < bestDist) { target = e; bestDist = d; }
      }

      if (target) {
        s.facing = { x: (target.x - s.x) / (bestDist || 1), y: (target.y - s.y) / (bestDist || 1) };
        if (s.attackTimer > 0) s.attackTimer = Math.max(0, s.attackTimer - dt);
        if (s.attackTimer <= 0 && bestDist <= s.attackRange) {
          s.attackTimer = s.attackPeriod;
          target.takeDamage(s.attackDamage, this.time, s, "PHYSICAL_DAMAGE");
          this.effect("text", target.x, target.y - target.radius, {
            text: `-${Math.round(s.attackDamage)}`, color: "#ffd27a", duration: 0.8,
          });
          try { this.onDamage?.(target, s.attackDamage, s); } catch {}
        }
      }
    }
  }

  /** Ciclo de vida das armadilhas: expira por duração e dispara ao inimigo entrar no raio. */
  updateTraps(dt) {
    for (let i = this.traps.length - 1; i >= 0; i--) {
      const t = this.traps[i];
      if (!t || !t.armed) { this.traps.splice(i, 1); continue; }

      // Duração expirou.
      t.lifeRemaining -= dt;
      if (t.lifeRemaining <= 0) { t.armed = false; this.traps.splice(i, 1); continue; }

      // Verifica proximidade de inimigos.
      const targets = this.living(t.team === "player" ? "enemy" : "player");
      for (const p of targets) {
        if (t.triggered) break;
        const d = Math.hypot(p.x - t.x, p.y - t.y);
        if (d <= t.triggerRadius + (p.radius || 65)) {
          t.triggered = true;
          t.armed = false;
          p.takeDamage(t.damage, this.time, t, "MAGIC_DAMAGE");
          this.effect("text", p.x, p.y - p.radius, {
            text: `-${Math.round(t.damage)}`, color: "#ff7b86", duration: 0.9,
          });
          try { this.onDamage?.(p, t.damage, t); } catch {}

          // Efeito adicional (stun/slow/root) aplicado via applyEffects.
          if (t.effectType !== "none" && t.effectDuration > 0) {
            applyEffects([{
              type: t.effectType,
              target: "hit",
              enabled: true,
              duration: t.effectDuration,
              intensity: t.effectType === "slow" ? t.effectIntensity : undefined,
            }], {
              source: t,
              target: p,
              aim: { x: p.x, y: p.y },
              arena: this.arena,
              damage: (unit, amount, type) => unit.takeDamage(amount, this.time, t, type),
            });
          }
          this.traps.splice(i, 1);
          break;
        }
      }
    }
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
