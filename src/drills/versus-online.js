/**
 * VersusOnline — partida 1v1 humana com servidor AUTORITATIVO central.
 *
 * Modelo: SERVIDOR-AUTORITATIVO (os dois clients são thin clients iguais).
 *   - o servidor simula TODA a partida em ticks de 20 Hz (ordens estilo LoL,
 *     auto-ataque com projéteis, skillshots, dano, morte, respawn, placar)
 *     e emite snapshots de estado (20 Hz) para os dois jogadores;
 *   - cada client envia a própria intenção (~30 Hz + eventos de borda):
 *     cliques, analógico, stop/lock e casts de habilidade;
 *   - o client faz predição local de movimento do próprio campeão e corrige
 *     suavemente no snapshot (sem elástico), interpolando o oponente.
 *
 * O caminho de input continua sendo o mesmo de todos os modos (`applyInput`),
 * e as regras de combate espelham `combat.js` no servidor.
 */
import { World, Projectile } from "../engine/world.js";
import { applyInput } from "../engine/controls.js";
import { makePlayerSync as makePlayer } from "../engine/factory.js";
import { ARENA } from "../engine/battlefield.js";
import { castAbility, resolveAttack, tickAbilities } from "../engine/combat.js";
import { aimPreview } from "../engine/aim.js";
import { renderDrillScene } from "../rendering/render.js";
import { clamp } from "../core/math.js";
import { Carry } from "../champions/Carry.js";
import { Ahri } from "../champions/Ahri.js";
import { Dummy } from "../champions/Dummy.js";

const FALLBACK_BY_ALIAS = { Carry, Ahri, Dummy };
const SNAPSHOT_INTERVAL = 0.05; // 20 Hz
const INPUT_INTERVAL = 1 / 30;  // 30 Hz

function resolveChampion(alias, champions = []) {
  const found = champions.find((c) => c && c.alias === alias);
  if (found) return found;
  return FALLBACK_BY_ALIAS[alias] || Carry;
}

function unitState(unit) {
  if (!unit) return null;
  return {
    x: unit.x,
    y: unit.y,
    alive: unit.alive,
    hp: unit.hp,
    maxHp: unit.maxHp,
    mana: unit.mana,
    maxMana: unit.maxMana,
    facing: { x: unit.facing?.x ?? 1, y: unit.facing?.y ?? 0 },
    moving: !!unit.moving,
    alive: unit.alive,
    attackTimer: unit.attackTimer,
    attackPeriod: unit.attackPeriod,
    casting: unit.casting,
    attackSerial: unit.attackSerial,
    hitFlash: unit.hitFlash,
    radius: unit.radius,
    respawnAt: unit.respawnAt || 0,
    buffAttackSpeed: unit.buffAttackSpeed,
    buffAttackSpeedTimer: unit.buffAttackSpeedTimer,
    buffMoveSpeed: unit.buffMoveSpeed,
    buffMoveSpeedTimer: unit.buffMoveSpeedTimer,
    buffRangeTimer: unit.buffRangeTimer,
    buffVamp: unit.buffVamp,
    buffVampTimer: unit.buffVampTimer,
    debuffAttackSpeed: unit.debuffAttackSpeed,
    debuffAttackSpeedTimer: unit.debuffAttackSpeedTimer,
    debuffMoveSpeed: unit.debuffMoveSpeed,
    debuffMoveSpeedTimer: unit.debuffMoveSpeedTimer,
    abilityCooldowns: { ...(unit.abilityCooldowns || {}) },
    // Status de efeitos de habilidade (Fase 1 do catálogo)
    ...statusState(unit),
  };
}

/** Serializa CC/escudo/DoT/dash para o snapshot (espelha game-sim playerState). */
function statusState(unit) {
  if (!unit) return {};
  return {
    stunTimer: unit.stunTimer || 0,
    rootTimer: unit.rootTimer || 0,
    silenceTimer: unit.silenceTimer || 0,
    disarmTimer: unit.disarmTimer || 0,
    shield: unit.shield || 0,
    shieldTimer: unit.shieldTimer || 0,
    dot: unit.dot
      ? {
          dps: unit.dot.dps,
          remaining: unit.dot.remaining,
          interval: unit.dot.interval,
          tick: unit.dot.tick,
          damageType: unit.dot.damageType,
        }
      : null,
    dashState: unit.dashState ? { ...unit.dashState } : null,
    knockState: unit.knockState ? { ...unit.knockState } : null,
  };
}

/** Aplica os status vindos do snapshot (ignora payloads antigos sem os campos). */
function applyStatusState(unit, s) {
  if (!unit || !s) return;
  if (!("stunTimer" in s) && !("shield" in s) && !("dot" in s)) return;
  unit.stunTimer = s.stunTimer || 0;
  unit.rootTimer = s.rootTimer || 0;
  unit.silenceTimer = s.silenceTimer || 0;
  unit.disarmTimer = s.disarmTimer || 0;
  unit.shield = s.shield || 0;
  unit.shieldTimer = s.shieldTimer || 0;
  unit.dot = s.dot ? { ...s.dot, source: unit.dot?.source || null } : null;
  unit.dashState = s.dashState ? { ...s.dashState } : null;
  unit.knockState = s.knockState ? { ...s.knockState } : null;
}

export class OnlineVersusDrill {
  constructor({ champion, champion2, role = "p1", isHost = role === "p1", abilitiesEnabled = true, rng, champions = [], serverAuthoritative = false }) {
    this.world = new World(ARENA);
    this.rng = rng;
    this.role = role;
    this.localRole = role;
    this.remoteRole = role === "p1" ? "p2" : "p1";
    this.isHost = isHost;
    this.serverAuthoritative = serverAuthoritative; // servidor central simula para ambos
    this.abilitiesEnabled = abilitiesEnabled;
    this.online = true;

    this.duration = 180;
    this.timeLeft = 180;
    this.ready = 2.4;
    this.finished = false;
    this.outcome = "completed";
    this.playerKills = 0;
    this.botKills = 0;

    const localData = resolveChampion(champion?.alias ?? champion, champions);
    const remoteData = resolveChampion(champion2?.alias ?? champion2, champions);
    const localLeft = role === "p1";
    const localX = ARENA.w * (localLeft ? 0.25 : 0.75);
    const remoteX = ARENA.w * (localLeft ? 0.75 : 0.25);

    this.player = makePlayer(localData, localX, ARENA.h / 2, 1);
    this.player.team = "player";
    this.player.isPlayer = true;
    this.world.add(this.player);

    this.player2 = makePlayer(remoteData, remoteX, ARENA.h / 2, 1);
    this.player2.team = "enemy";
    this.player2.isPlayer = false;
    this.world.add(this.player2);

    this.metrics = {
      attacksStarted: 0,
      attacksLanded: 0,
      attacksResolved: 0,
      damageDealt: 0,
      damageTaken: 0,
      casts: 0,
      kills: 0,
    };

    this.onMoveMarker = null;
    this.onNetInput = null;   // guest → main → socket
    this.onSnapshot = null;   // host → main → socket

    this._sendTimer = 0;
    this._inputTimer = 0;
    this._pendingClicks = [];
    this._lastSnapshotAt = 0;
    this._snapshotAt = 0;
    this._remoteAnalog = null;
    this._remoteEvents = [];
    this._lastRemoteLock = false;
    this._projPool = new Map();
    this._shotPool = new Map();
    this._summPool = new Map();
    this._netSeq = 0;
    this.powerups = [];
    this.summons = [];
    this.traps = [];

    if (isHost) this._bindHostCombat();
  }

  _bindHostCombat() {
    this.world.onDamage = (unit, amount, source) => {
      if (!unit || !source) return;
      if (source === this.player && unit === this.player2) this.metrics.damageDealt += amount;
      else if (source === this.player2 && unit === this.player) this.metrics.damageTaken += amount;
    };

    this.world.onDeath = (unit) => {
      if (!unit) return;
      if (unit === this.player2) {
        this.playerKills += 1;
        this.metrics.kills += 1;
        this.player2.respawnAt = this.world.time + 4;
        const heal = Math.max(1, Math.floor(this.player.maxHp * 0.5));
        this.player.hp = Math.min(this.player.maxHp, this.player.hp + heal);
        if (this.playerKills >= 5) this._finishHost();
      } else if (unit === this.player) {
        this.botKills += 1;
        this.player.respawnAt = this.world.time + 4;
        if (this.botKills >= 5) this._finishHost();
      }
    };
  }

  _finishHost() {
    if (this.finished) return;
    this.finished = true;
    this.outcome = this.playerKills >= this.botKills ? "victory" : "defeat";
    this._sendSnapshot(true);
  }

  /** Host recebe a intenção do guest (via socket). */
  applyRemoteNet(input) {
    if (!this.isHost || !input || typeof input !== "object") return;
    this._remoteAnalog = input.analog && Number.isFinite(input.analog.x) && Number.isFinite(input.analog.y)
      ? { x: clamp(input.analog.x, -1, 1), y: clamp(input.analog.y, -1, 1) }
      : null;
    this._remoteEvents.push({
      clicks: Array.isArray(input.clicks)
        ? input.clicks
            .filter((c) => c && Number.isFinite(c.x) && Number.isFinite(c.y))
            .slice(0, 8)
            .map((c) => ({ button: c.button === 0 ? 0 : 2, x: c.x, y: c.y }))
        : [],
      stop: !!input.stop,
      attackMove: !!input.attackMove,
      lock: !!input.lock,
      cast: input.cast && typeof input.cast.slot === "string" && Number.isFinite(input.cast.x) && Number.isFinite(input.cast.y)
        ? { slot: input.cast.slot, x: input.cast.x, y: input.cast.y }
        : null,
    });
    // Limite defensivo: o host processa a fila a cada frame.
    if (this._remoteEvents.length > 30) this._remoteEvents.splice(0, this._remoteEvents.length - 30);
  }

  _applyRemoteInput(dt) {
    if (!this.player2) return;
    if (!this.player2.alive) {
      this.player2.analogMoving = false;
      this._remoteEvents.length = 0;
      return;
    }

    // Analógico mobile (joystick): movimento contínuo fora do sistema de ordens.
    this.player2.analogMoving = false;
    const analog = this._remoteAnalog;
    if (analog) {
      const mag = Math.hypot(analog.x, analog.y);
      if (mag > 0.15) {
        const moved = this.player2.moveDirection(analog.x, analog.y, dt, Math.min(1, mag));
        this.player2.analogMoving = moved;
        this.player2.moving = moved ? Math.min(1, mag) : 0;
      }
    }

    // Processa TODOS os eventos de borda acumulados desde o último frame
    // (um payload mais novo não pode apagar um cast/clique ainda não lido).
    const events = this._remoteEvents.splice(0, this._remoteEvents.length);
    for (const ri of events) {
      if (ri.stop) this.player2.controller.stop();

      // Target lock mobile: aplica só na transição para não sobrescrever
      // cliques de movimento mais novos.
      if (ri.lock && !this._lastRemoteLock) this.player2.controller.lockTarget(this.player);
      this._lastRemoteLock = ri.lock;

      // Cliques: o "alvo" do guest é o nosso player local. `unitUnderCursor`
      // ignora unidades team "player", então tratamos o clique no campeão aqui.
      const rest = [];
      for (const click of ri.clicks) {
        const reach = (this.player.hitRadius ?? this.player.radius ?? 65) + 60;
        const clickedPlayer = this.player.alive &&
          Math.hypot(click.x - this.player.x, click.y - this.player.y) <= reach;
        if (clickedPlayer) this.player2.controller.attackUnit(this.player);
        else rest.push(click);
      }

      const adapter = {
        mouse: { x: 0, y: 0 },
        analog: null,
        attackMoveActive: ri.attackMove,
        clicks: rest,
        lastClick: null,
        takeClicks() { const out = this.clicks; this.clicks = []; return out; },
        hit() { return false; },
      };
      try { applyInput(this.player2, adapter, this.world, null, dt); } catch {}

      if (ri.cast) {
        if (castAbility(this.player2, ri.cast.slot, ri.cast.x, ri.cast.y, this.world)) {
          this.metrics.casts += 1;
        }
      }
    }
  }

  _sendSnapshot(force = false) {
    if (!this.isHost || !this.onSnapshot) return;
    const now = performance.now();
    if (!force && now - this._lastSnapshotAt < SNAPSHOT_INTERVAL * 1000) return;
    this._lastSnapshotAt = now;

    for (const p of this.world.projectiles) {
      if (!p.netId) p.netId = ++this._netSeq;
    }
    for (const s of this.world.skillshots) {
      if (!s.netId) s.netId = ++this._netSeq;
    }

    const canonical = this.playerKills > this.botKills ? "p1"
      : this.botKills > this.playerKills ? "p2" : "draw";

    this.onSnapshot({
      matchTime: this.world.time,
      ready: this.ready,
      timeLeft: this.timeLeft,
      kills: { p1: this.playerKills, p2: this.botKills },
      finished: this.finished,
      outcome: canonical,
      units: {
        p1: unitState(this.player),
        p2: unitState(this.player2),
      },
      projectiles: this.world.projectiles.slice(0, 40).map((p) => ({
        id: p.netId,
        x: p.x,
        y: p.y,
        dirX: p.dirX,
        dirY: p.dirY,
        speed: p.speed || 0,
        color: p.color,
        width: p.width || 16,
        team: p.team,
      })),
      skillshots: this.world.skillshots.slice(0, 20).map((s) => ({
        id: s.netId,
        kind: s.kind,
        x: s.x,
        y: s.y,
        dirX: s.dirX,
        dirY: s.dirY,
        length: s.length,
        width: s.width,
        radius: s.radius,
        speed: s.speed,
        traveled: s.traveled,
        phase: s.phase,
        elapsed: s.elapsed,
        castTime: s.castTime,
        team: s.team,
        headX: s.headX,
        headY: s.headY,
      })),
      summons: this.world.summons.map((s) => ({
        id: s.id,
        ownerRole: s.ownerRole,
        x: s.x,
        y: s.y,
        hp: s.hp,
        maxHp: s.maxHp,
        radius: s.radius,
        facing: s.facing,
        moveSpeed: s.moveSpeed,
        attackRange: s.attackRange,
        lifeRemaining: s.lifeRemaining,
      })),
      traps: this.world.traps.map((t) => ({
        id: t.id,
        ownerRole: t.ownerRole,
        x: t.x,
        y: t.y,
        radius: t.radius,
        triggerRadius: t.triggerRadius,
        damage: t.damage,
        effectType: t.effectType,
        effectDuration: t.effectDuration,
        effectIntensity: t.effectIntensity,
        lifeRemaining: t.lifeRemaining,
        armed: t.armed,
      })),
    });
  }

  /** Guest recebe o snapshot autoritativo do host. */
  applySnapshot(snap) {
    if (!snap || !snap.units) return;
    const local = snap.units[this.localRole];
    const remote = snap.units[this.remoteRole];
    if (local) this._targetUnit(this.player, local);
    if (remote) this._targetUnit(this.player2, remote);

    const kills = snap.kills || {};
    this.playerKills = kills[this.localRole] ?? 0;
    this.botKills = kills[this.remoteRole] ?? 0;
    this.timeLeft = Number.isFinite(snap.timeLeft) ? snap.timeLeft : this.timeLeft;
    this.ready = Number.isFinite(snap.ready) ? snap.ready : this.ready;
    this.world.time = Math.max(this.world.time, snap.matchTime || 0);

    if (snap.finished && !this.finished) {
      this.finished = true;
      if (snap.outcome === "draw") this.outcome = "defeat";
      else this.outcome = snap.outcome === this.localRole ? "victory" : "defeat";
    }

    this._snapshotAt = performance.now();
    this._snapProjectiles = Array.isArray(snap.projectiles) ? snap.projectiles : [];
    this._snapSkillshots = Array.isArray(snap.skillshots) ? snap.skillshots : [];
    this.powerups = Array.isArray(snap.powerups) ? snap.powerups : [];
    this._syncVisuals(0);
  }

  /** Aplica o estado autoritativo vindo do servidor central (game-state). */
  applyServerState(snap) {
    if (!snap || !snap.players) return;
    const local = snap.players[this.localRole];
    const remote = snap.players[this.remoteRole];
    if (local) this._applyServerUnit(this.player, local);
    if (remote) this._applyServerUnit(this.player2, remote);

    this.timeLeft = Number.isFinite(snap.timeLeft) ? snap.timeLeft : this.timeLeft;
    this.world.time = Math.max(this.world.time, snap.matchTime || 0);

    if (snap.score) {
      this.playerKills = snap.score[this.localRole] ?? 0;
      this.botKills = snap.score[this.remoteRole] ?? 0;
    }

    if (snap.finished && !this.finished) {
      this.finished = true;
      this.outcome = snap.outcome === 'draw' ? 'defeat'
        : snap.outcome === this.localRole ? 'victory' : 'defeat';
    }

    // Projéteis/skillshots vêm com `team` = role do dono ('p1'/'p2');
    // converte para a visão local (player/enemy) para render/combate visual.
    this._snapProjectiles = Array.isArray(snap.projectiles)
      ? snap.projectiles.map((p) => ({ ...p, team: p.team === this.localRole ? "player" : "enemy" }))
      : [];
    this._snapSkillshots = Array.isArray(snap.skillshots)
      ? snap.skillshots.map((s) => ({ ...s, team: s.team === this.localRole ? "player" : "enemy" }))
      : [];
    this.powerups = Array.isArray(snap.powerups) ? snap.powerups : [];
    this.summons = Array.isArray(snap.summons) ? snap.summons : [];
    this.traps = Array.isArray(snap.traps) ? snap.traps : [];
    this._snapshotAt = performance.now();
    this._syncVisuals(0);
  }

  _applyServerUnit(unit, s) {
    if (!unit || !s) return;
    unit.maxHp = s.maxHp ?? unit.maxHp;
    unit.hp = s.hp ?? unit.hp;
    unit.maxMana = s.maxMana ?? unit.maxMana;
    unit.mana = s.mana ?? unit.mana;
    unit.alive = !!s.alive;
    unit.facing = s.facing || unit.facing;
    unit.moving = s.moving ? 1 : 0;
    unit.attackTimer = s.attackTimer ?? unit.attackTimer;
    unit.attackPeriod = s.attackPeriod ?? unit.attackPeriod;
    unit.casting = s.casting ?? 0;
    unit.attackSerial = s.attackSerial ?? unit.attackSerial;
    unit.hitFlash = s.hitFlash ?? 0;
    unit.radius = s.radius ?? unit.radius;
    unit.hitRadius = s.radius ?? unit.hitRadius;
    unit.respawnAt = s.respawnAt ?? 0;
    unit.buffDamage = s.buffDamage ?? 1;
    unit.buffAttackSpeed = s.buffAttackSpeed ?? 1;
    unit.buffAttackSpeedTimer = s.buffAttackSpeedTimer ?? 0;
    unit.buffMoveSpeed = s.buffMoveSpeed ?? 1;
    unit.buffMoveSpeedTimer = s.buffMoveSpeedTimer ?? 0;
    unit.buffRangeTimer = s.buffRangeTimer ?? unit.buffRangeTimer ?? 0;
    unit.buffVamp = s.buffVamp ?? 0;
    unit.buffVampTimer = s.buffVampTimer ?? 0;
    unit.debuffAttackSpeed = s.debuffAttackSpeed ?? 1;
    unit.debuffAttackSpeedTimer = s.debuffAttackSpeedTimer ?? 0;
    unit.debuffMoveSpeed = s.debuffMoveSpeed ?? 1;
    unit.debuffMoveSpeedTimer = s.debuffMoveSpeedTimer ?? 0;
    unit.attackRange = s.attackRange ?? unit.attackRange;
    // Canalização (Fase 2).
    unit.channeling = !!s.channeling;
    unit.channelTimer = s.channelTimer ?? 0;
    if (s.channeling) {
      unit.channelInterruptible = s.channelInterruptible !== false;
      unit.channelEffects = s.channelEffects || [];
    } else {
      unit.channelEffects = [];
    }
    if (s.abilityCooldowns) unit.abilityCooldowns = { ...s.abilityCooldowns };
    applyStatusState(unit, s);

    if (!unit.alive) {
      unit.x = s.x;
      unit.y = s.y;
      unit._netTarget = { x: s.x, y: s.y };
      unit.deadChecked = true;
      return;
    }
    // Snap em teleporte (respawn) e interpolação suave no resto do tempo.
    const drift = Math.hypot(s.x - unit.x, s.y - unit.y);
    if (drift > 400 || unit._netTarget == null) { unit.x = s.x; unit.y = s.y; }
    unit._netTarget = { x: s.x, y: s.y };
    unit.deadChecked = false;
  }

  _targetUnit(unit, s) {
    if (!unit || !s) return;
    const wasAlive = unit._netWasAlive !== false;
    const becameAlive = !wasAlive && s.alive;
    if (!unit._netTarget || becameAlive) {
      unit.x = s.x;
      unit.y = s.y;
    }
    unit._netWasAlive = s.alive;
    unit._netTarget = { x: s.x, y: s.y };

    unit.maxHp = s.maxHp ?? unit.maxHp;
    unit.hp = s.hp ?? unit.hp;
    unit.maxMana = s.maxMana ?? unit.maxMana;
    unit.mana = s.mana ?? unit.mana;
    unit.alive = !!s.alive;
    unit.facing = s.facing || unit.facing;
    unit.moving = s.moving ? 1 : 0;
    unit.attackTimer = s.attackTimer ?? 0;
    unit.attackPeriod = s.attackPeriod ?? unit.attackPeriod;
    unit.casting = s.casting ?? 0;
    unit.attackSerial = s.attackSerial ?? unit.attackSerial;
    unit.hitFlash = s.hitFlash ?? 0;
    unit.radius = s.radius ?? unit.radius;
    unit.respawnAt = s.respawnAt ?? 0;
    unit.buffAttackSpeed = s.buffAttackSpeed ?? 1;
    unit.buffAttackSpeedTimer = s.buffAttackSpeedTimer ?? 0;
    unit.buffMoveSpeed = s.buffMoveSpeed ?? 1;
    unit.buffMoveSpeedTimer = s.buffMoveSpeedTimer ?? 0;
    unit.buffRangeTimer = s.buffRangeTimer ?? 0;
    unit.buffVamp = s.buffVamp ?? 0;
    unit.buffVampTimer = s.buffVampTimer ?? 0;
    unit.debuffAttackSpeed = s.debuffAttackSpeed ?? 1;
    unit.debuffAttackSpeedTimer = s.debuffAttackSpeedTimer ?? 0;
    unit.debuffMoveSpeed = s.debuffMoveSpeed ?? 1;
    unit.debuffMoveSpeedTimer = s.debuffMoveSpeedTimer ?? 0;
    unit.attackRange = s.attackRange ?? unit.attackRange;
    if (s.abilityCooldowns) unit.abilityCooldowns = { ...s.abilityCooldowns };
    applyStatusState(unit, s);
    if (!s.alive) unit.deadChecked = true;
  }

  /**
   * Envia a intenção de input ao servidor central (modo server-authoritative).
   * Eventos de borda (cliques/stop/cast/lock) saem imediatos; o analógico
   * sai continuamente a ~30 Hz para o movimento ficar fluido no servidor.
   */
  _captureServerInput(dt, input, edges) {
    // aimPreview gerencia o estado de mirar Q/W/E/R a cada frame.
    let cast = null;
    if (this.abilitiesEnabled) {
      const released = aimPreview.tick(input, this.player);
      if (released) {
        const mx = input?.mouse?.x;
        const my = input?.mouse?.y;
        if (Number.isFinite(mx) && Number.isFinite(my)) cast = { slot: released.slot, x: mx, y: my };
      }
    }

    // Cliques novos entram na fila de pendências (um clique nunca se perde
    // se o envio do frame anterior foi adiado pelo throttle de 30 Hz).
    if (edges.clicks.length) this._pendingClicks.push(...edges.clicks);

    const order = this.player?.controller?.order;
    const lock = !!order && order.kind === "attack" && order.target === this.player2;
    // Semântica da ordem de ataque: desktop right-click = persegue (chase true);
    // target lock mobile (HUD) = NUNCA persegue (chase false). Enviar o estado
    // real da ordem evita que o lock do desktop "desligue" o chase no servidor.
    const chase = order && order.kind === "attack" ? order.chase !== false : null;

    const analog = input?.analog || null;
    const hasAnalog = !!analog && (Math.abs(analog.x) > 0.05 || Math.abs(analog.y) > 0.05);

    this._inputTimer += dt;
    const hasEdge = edges.stop || cast || this._pendingClicks.length > 0 || lock !== this._lastRemoteLock;
    if (!hasAnalog && !hasEdge && this._inputTimer < INPUT_INTERVAL) return;
    this._inputTimer = 0;
    this._lastRemoteLock = lock;

    const payload = {
      analog: hasAnalog ? { x: analog.x, y: analog.y } : null,
      clicks: this._pendingClicks.slice(0, 8),
      stop: edges.stop,
      attackMove: !!input.attackMoveActive,
      lock,
      chase,
      cast,
    };
    // Cliques são eventos: saem da fila somente quando de fato enviados.
    this._pendingClicks.length = 0;
    try { this.onNetInput?.(payload); } catch {}
  }

  _captureInput(dt, input) {
    if (!input) return;
    if (Array.isArray(input.clicks)) this._pendingClicks.push(...input.takeClicks());
    const stop = input.hit("KeyS");
    const attackMove = !!input.attackMoveActive;

    let cast = null;
    if (this.abilitiesEnabled) {
      const released = aimPreview.tick(input, this.player);
      if (released) {
        const mx = input.mouse?.x;
        const my = input.mouse?.y;
        if (Number.isFinite(mx) && Number.isFinite(my)) cast = { slot: released.slot, x: mx, y: my };
      }
    }

    const order = this.player?.controller?.order;
    const lock = !!order && order.kind === "attack" && order.target === this.player2;

    const analog = input.analog && (input.analog.x || input.analog.y);
    const hasAnalog = !!analog && (Math.abs(analog.x) > 0.05 || Math.abs(analog.y) > 0.05);

    this._inputTimer += dt;
    const hasEdge = stop || cast || lock !== this._lastRemoteLock || this._pendingClicks.length > 0;
    const shouldSend = hasEdge || hasAnalog || this._inputTimer >= INPUT_INTERVAL;
    if (!shouldSend) return;
    this._inputTimer = 0;
    this._lastRemoteLock = lock;

    const payload = {
      analog: input.analog && (input.analog.x || input.analog.y)
        ? { x: input.analog.x, y: input.analog.y }
        : null,
      clicks: this._pendingClicks.slice(0, 8),
      stop,
      attackMove,
      lock,
      cast,
    };
    // Cliques são eventos: enviados uma única vez.
    this._pendingClicks.length = 0;
    try { this.onNetInput?.(payload); } catch {}
  }

  _syncVisuals(dt) {
    // Projéteis: pool estável (a cena usa a identidade do objeto como chave).
    const active = [];
    const seen = new Set();
    for (const p of this._snapProjectiles || []) {
      if (!p || p.id == null) continue;
      seen.add(p.id);
      let obj = this._projPool.get(p.id);
      if (!obj) {
        obj = new Projectile({ x: p.x, y: p.y, team: p.team || "enemy", width: p.width || 16 });
        obj.netId = p.id;
        this._projPool.set(p.id, obj);
      }
      obj.x = p.x;
      obj.y = p.y;
      obj.dirX = p.dirX ?? 1;
      obj.dirY = p.dirY ?? 0;
      obj.speed = p.speed ?? 0;
      obj.color = p.color;
      obj.team = p.team || "enemy";
      obj.dead = false;
      // Extrapolação curta até o próximo snapshot (20 Hz).
      if (dt > 0 && obj.speed > 0) {
        obj.x += obj.dirX * obj.speed * dt;
        obj.y += obj.dirY * obj.speed * dt;
      }
      active.push(obj);
    }
    for (const id of [...this._projPool.keys()]) {
      if (!seen.has(id)) this._projPool.delete(id);
    }
    this.world.projectiles = active;

    // Skillshots: mesma ideia; render usa headX/headY/phase/traveled.
    const shots = [];
    const seenShots = new Set();
    for (const s of this._snapSkillshots || []) {
      if (!s || s.id == null) continue;
      seenShots.add(s.id);
      let obj = this._shotPool.get(s.id);
      if (!obj) {
        obj = { id: s.id };
        this._shotPool.set(s.id, obj);
      }
      Object.assign(obj, s);
      obj.dead = false;
      if (dt > 0) {
        if (obj.phase === "telegraph") {
          obj.elapsed = Math.min(obj.castTime || 0, (obj.elapsed || 0) + dt);
        } else if (obj.phase === "flying") {
          obj.traveled = Math.min(obj.length || 0, (obj.traveled || 0) + (obj.speed || 0) * dt);
          obj.headX = obj.x + obj.dirX * obj.traveled;
          obj.headY = obj.y + obj.dirY * obj.traveled;
        }
      }
      if (obj.headX == null) {
        obj.headX = obj.x + (obj.dirX || 0) * (obj.traveled || 0);
        obj.headY = obj.y + (obj.dirY || 0) * (obj.traveled || 0);
      }
      shots.push(obj);
    }
    for (const id of [...this._shotPool.keys()]) {
      if (!seenShots.has(id)) this._shotPool.delete(id);
    }
    this.world.skillshots = shots;

    // Fase 2: summons e armadilhas vindas do servidor.
    const summonObjs = [];
    const seenSummons = new Set();
    for (const s of this.summons || []) {
      if (!s || s.id == null) continue;
      seenSummons.add(s.id);
      let obj = this._summPool?.get(s.id);
      if (!obj) {
        obj = { id: s.id, hp: s.hp, maxHp: s.maxHp };
        this._summPool ??= new Map();
        this._summPool.set(s.id, obj);
      }
      Object.assign(obj, s);
      obj.dead = !s.alive || s.hp <= 0;
      summonObjs.push(obj);
    }
    for (const id of [...(this._summPool?.keys() || [])]) {
      if (!seenSummons.has(id)) this._summPool.delete(id);
    }
    this.world.summons = summonObjs;

    const trapObjs = [];
    const seenTraps = new Set();
    for (const t of this.traps || []) {
      if (!t || t.id == null) continue;
      seenTraps.add(t.id);
      trapObjs.push({ ...t, dead: !t.armed });
    }
    this.world.traps = trapObjs;
  }

  _interpolate(dt) {
    for (const [unit, predicted] of [[this.player, this.serverAuthoritative], [this.player2, false]]) {
      if (!unit || !unit._netTarget) continue;
      if (!unit.alive) { unit.x = unit._netTarget.x; unit.y = unit._netTarget.y; continue; }
      // Com predição local a correção para a autoridade é suave (evita elástico):
      // a ordem local já moveu o campeão; o servidor confirma um pouco depois.
      const k = 1 - Math.exp(-Math.max(0, dt) * (predicted ? 8 : 22));
      unit.x += (unit._netTarget.x - unit.x) * k;
      unit.y += (unit._netTarget.y - unit.y) * k;
    }
  }

  update(dt, input) {
    if (this.finished) return;

    // ---------- Servidor central é a autoridade: thin client + predição ----------
    if (this.serverAuthoritative) {
      // Countdown local apenas para o HUD. Enquanto conta, NÃO envia input:
      // o servidor já simula e ambos os clientes iniciam no mesmo momento.
      if (this.ready > 0) {
        this.ready = Math.max(0, this.ready - dt);
        return;
      }
      this.timeLeft = Math.max(0, this.timeLeft - dt);
      if (!input) return;

      // Consome os eventos de borda UMA vez (hit/takeClicks são consumíveis).
      const stop = typeof input.hit === "function" ? input.hit("KeyS") : false;
      const clicks = typeof input.takeClicks === "function" ? input.takeClicks() : [];

      // Envia a intenção ao servidor (30 Hz + eventos de borda imediatos).
      this._captureServerInput(dt, input, { stop, clicks });

      // Predição local do jogador local: ordens/movimento respondem agora;
      // o snapshot do servidor corrige posição, HP, cooldowns e projéteis.
      if (this.player?.alive) {
        const predInput = {
          analog: input.analog || null,
          hit: (code) => (code === "KeyS" ? stop : false),
          attackMoveActive: !!input.attackMoveActive,
          mouse: input.mouse,
          lastClick: input.lastClick,
          // applyInput não consome o array devolvido — reusa os mesmos cliques
          // que já foram enviados ao servidor.
          takeClicks: () => clicks,
        };
        applyInput(this.player, predInput, this.world, (x, y, color) => this.onMoveMarker?.(x, y, color), dt);
        if (this.player.controller) this.player.controller.update(dt, this.world);
        tickAbilities(this.player, dt);
      }

      this.world.time += dt;
      // Interpolação/correção em direção ao estado autoritativo.
      this._interpolate(dt);
      this._syncVisuals(dt);
      return;
    }

    // ---------- Modelo legado host-authoritativo (mantido para retrocompat) ----------
    // Countdown: host manda junto no snapshot para os dois verem o mesmo 3-2-1.
    if (this.ready > 0) {
      if (this.isHost) {
        this.ready = Math.max(0, this.ready - dt);
        try { this.world.update(dt); } catch {}
        this._sendSnapshot();
      } else {
        this._captureInput(dt, input);
        try { this.world.update(dt); } catch {}
      }
      return;
    }

    if (this.isHost) {
      this.timeLeft = Math.max(0, this.timeLeft - dt);
      if (this.timeLeft <= 0) { this._finishHost(); return; }

      // Jogador local (host) — mesmo caminho de input de todos os modos.
      if (this.player?.alive) {
        applyInput(this.player, input, this.world, (x, y, color) => this.onMoveMarker?.(x, y, color), dt);
        if (this.abilitiesEnabled) {
          const released = aimPreview.tick(input, this.player);
          if (released) {
            const mx = input.mouse?.x; const my = input.mouse?.y;
            if (Number.isFinite(mx) && Number.isFinite(my)) {
              if (castAbility(this.player, released.slot, mx, my, this.world)) this.metrics.casts += 1;
            }
          }
        }
        if (this.player.controller) this.player.controller.update(dt, this.world);
        tickAbilities(this.player, dt);
        const resolved = this.player.tickTimers(dt);
        if (resolved) resolveAttack(this.player, this.world, resolved, null);
      } else if (this.player && this.player.respawnAt && this.world.time >= this.player.respawnAt) {
        this.player.hp = this.player.maxHp;
        this.player.alive = true;
        this.player.respawnAt = 0;
        this.player.deadChecked = false;
      }

      // Jogador remoto (guest), dirigido pela intenção recebida.
      if (this.player2?.alive) {
        this._applyRemoteInput(dt);
        if (this.player2.controller) this.player2.controller.update(dt, this.world);
        tickAbilities(this.player2, dt);
        const resolved = this.player2.tickTimers(dt);
        if (resolved) resolveAttack(this.player2, this.world, resolved, null);
      } else if (this.player2 && this.player2.respawnAt && this.world.time >= this.player2.respawnAt) {
        this.player2.hp = this.player2.maxHp;
        this.player2.alive = true;
        this.player2.respawnAt = 0;
        this.player2.deadChecked = false;
      }

      try {
        this.world.update(dt);
        this.world.separate();
        this.world.clampUnits();
      } catch (e) {
        console.error("online versus world update error", e, e.stack);
      }
      this._sendSnapshot();
      return;
    }

    // Guest: aplica input localmente para predição imediata (responsividade),
    // captura para enviar ao host, anima a interpolação e aplica o snapshot.
    this.timeLeft = Math.max(0, this.timeLeft - dt);

    // --- Client-side prediction: o guest move seu próprio campeão agora ---
    if (this.player?.alive) {
      applyInput(this.player, input, this.world, (x, y, color) => this.onMoveMarker?.(x, y, color), dt);
      if (this.abilitiesEnabled) {
        const released = aimPreview.tick(input, this.player);
        if (released) {
          const mx = input.mouse?.x; const my = input.mouse?.y;
          if (Number.isFinite(mx) && Number.isFinite(my)) {
            if (castAbility(this.player, released.slot, mx, my, this.world)) this.metrics.casts += 1;
          }
        }
      }
      if (this.player.controller) this.player.controller.update(dt, this.world);
      tickAbilities(this.player, dt);
      const resolved = this.player.tickTimers(dt);
      if (resolved) resolveAttack(this.player, this.world, resolved, null);
    } else if (this.player && this.player.respawnAt && this.world.time >= this.player.respawnAt) {
      this.player.hp = this.player.maxHp;
      this.player.alive = true;
      this.player.respawnAt = 0;
      this.player.deadChecked = false;
    }

    this._captureInput(dt, input);
    this.world.time += dt;
    this._interpolate(dt);
    this._syncVisuals(dt);
  }

  render(scene, opts = {}) {
    renderDrillScene(scene, this.world, {
      player: this.player,
      showRanges: opts.showRanges !== false,
      attackMoveActive: opts.attackMoveActive,
      input: opts.input,
      focusTarget: this.player?.controller?.target,
      dt: opts.dt,
      powerups: this.powerups || [],
    });
  }

  result() {
    return {
      score: 0,
      verdict: this.outcome === "victory" ? "Vitória" : "Derrota",
      breakdown: [
        { name: "Seus abates", detail: "", value: this.playerKills, display: String(this.playerKills), color: "#4ea1ff" },
        { name: "Abates do oponente", detail: "", value: this.botKills, display: String(this.botKills), color: "#ff5f6d" },
        { name: "Habilidades", detail: "", value: this.metrics.casts, display: String(this.metrics.casts), color: "#4ea1ff" },
      ],
      stats: {
        casts: this.metrics.casts,
        playerKills: this.playerKills,
        botKills: this.botKills,
        damageDealt: this.metrics.damageDealt,
        damageTaken: this.metrics.damageTaken,
        duration: this.duration - this.timeLeft,
      },
    };
  }

  hud() {
    return [
      { label: "Seus abates", value: this.playerKills, tone: "good" },
      { label: "Abates do oponente", value: this.botKills },
      { label: "Tempo", value: Math.round(this.timeLeft) },
    ];
  }

  coach() {
    if (!this.player2 || !this.player2.alive) return "Oponente respawnando...";
    const d = Math.hypot(this.player.x - this.player2.x, this.player.y - this.player2.y);
    if (d <= this.player.attackRange) return "Oponente em alcance! Ataque ou recue.";
    return "Enfrente seu oponente ou mantenha distância.";
  }
}
