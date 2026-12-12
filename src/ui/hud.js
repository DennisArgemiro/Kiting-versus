/**
 * HUD — único módulo de interface em tempo real de todos os modos.
 *
 * main.js apenas chama updateHud(run) / updateCameraMode() no loop; aqui ficam
 * os slots de habilidades, barras de vida/recurso, retrato, atributos, chips
 * de métricas, coach e o banner. Todos os modos (treinos e arena) usam o
 * MESMO HUD — nunca um estilo de HUD por modo.
 */
import { orderLabel } from "../engine/orders.js";
import { formatTime } from "../core/math.js";

const $ = (sel) => document.querySelector(sel);

/** Textos de coach escritos para mouse, adaptados no celular. */
function mobileCoach(text) {
  if (!text || !window.matchMedia?.("(pointer: coarse)")?.matches) return text;
  return text
    .replace(/Bot em alcance! Ataque ou recue\./gi, "Bot no alcance! Toque ⚔️ ou recue.")
    .replace(/Encare o bot ou mantenha distância\./gi, "Aproxime com o joystick ou mantenha distância.")
    .replace(/Clique com o botão direito no (alvo|dummy|inimigo)/gi, "Toque em ⚔️ no $1")
    .replace(/clique com o botão direito no chão/gi, "use o joystick para se mover")
    .replace(/Clique com o botão direito/gi, "Toque")
    .replace(/Aproxime-se do (alvo|dummy|inimigo) para atacar/gi, "Aproxime-se com o joystick e ataque");
}

/** Banner global (usado por main.js e pelos avisos de countdown do HUD). */
export function banner(text, tone = "") {
  const el = $("#drill-banner");
  el.textContent = text;
  el.className = `banner is-on ${tone}`;
  clearTimeout(banner._timer);
  banner._timer = setTimeout(() => {
    el.className = `banner ${tone}`;
  }, 2200);
}

function updateChampionPortrait(player, ids) {
  const img = document.getElementById(ids.img);
  const levelEl = document.getElementById(ids.level);
  const arcEl = document.getElementById(ids.arc);
  const smallIconEl = document.getElementById(ids.smallIcon);
  const alias = (player && (player.alias || (player.data && player.data.alias))) || "Ahri";
  const level = (player && player.level) || 1;
  const progress = (player && player.portraitProgress) || 0;

  if (img) img.src = "./assets/champions/" + encodeURIComponent(alias) + ".png";
  if (levelEl) levelEl.textContent = String(level);

  if (arcEl) {
    const r = 30;
    const C = 2 * Math.PI * r;
    const len = C * Math.max(0, Math.min(1, progress));
    arcEl.style.strokeDasharray = len + " " + (C - len);
  }

  if (smallIconEl) {
    smallIconEl.innerHTML = '<svg viewBox="0 0 24 24"><path d="M13 2 L4 14 h6 l-1 8 9-12 h-6 z" fill="#4ea1ff"/></svg>';
  }
}

function updateHudBars(player, containerSelector) {
  const container = $(containerSelector);
  if (!container) return;
  const fills = container.querySelectorAll(".hud-bar-fill");
  const texts = container.querySelectorAll(".hud-bar-text");
  if (!fills.length) return;
  const hpMax = player.maxHp || 1;
  const hpPct = Math.max(0, Math.min(1, (player.hp ?? 0) / hpMax));
  const resMax = player.resourceMax || player.maxHp * 0.3;
  const resCur = player.resourceCur ?? resMax * 0.5;
  const resPct = Math.max(0, Math.min(1, resMax > 0 ? resCur / resMax : 0));
  fills[0].style.width = (hpPct * 100).toFixed(1) + "%";
  texts[0].textContent = String(Math.round(player.hp ?? 0));
  fills[1].style.width = (resPct * 100).toFixed(1) + "%";
  texts[1].textContent = String(Math.round(resCur));
}

/**
 * Modo de câmera no HUD — lê o MESMO estado do módulo engine/Camera.js
 * (input.cameraLocked é o inventário de câmera único compartilhado).
 */
const cameraModeEls = { drill: null, arena: null };
export function updateCameraMode(which, input) {
  if (!input) return;
  // Both drill and arena share the same global HUD camera mode element
  if (!cameraModeEls[which]) {
    cameraModeEls[which] = document.getElementById("hud-camera-mode");
  }
  const el = cameraModeEls[which];
  if (!el) return;
  const free = !input.cameraLocked;
  const centering = free && typeof input.down === "function" && input.down("Space");
  const state = !free ? "locked" : centering ? "centering" : "free";
  if (el.dataset.state === state) return;
  el.dataset.state = state;
  const text = el.querySelector(".camera-mode-text");
  if (text) text.textContent = !free ? "Câmera fixa" : centering ? "Câmera no campeão" : "Câmera livre";
}

/** Atualiza o HUD global da sessão em execução. */
export function updateHud(run, ids = {}) {
  const hpPct = Math.max(0, Math.min(1, run.player.hp / run.player.maxHp));
  const hpBar = $(ids.hpBar || "#hud-hp");
  updateMobileCombat(run);

  if (!updateHud._abilitiesInited) {
    renderAbilitiesHud(run.player, ids.abilities || "#hud-abilities");
    renderAttributesHud(run.player, ids.attributes || "#hud-attributes");
    updateHud._abilitiesInited = true;
  }
  updateAbilitiesCooldowns(run.player, ids.abilities || "#hud-abilities");
  updateHudBars(run.player, ids.abilities || "#hud-abilities");
  updateChampionPortrait(run.player, ids.portrait || { img: "hud-portrait-img", level: "hud-portrait-level", arc: "hud-portrait-arc", smallIcon: "hud-portrait-small-icon" });
  updateAttributesHud(run.player, ids.attributes || "#hud-attributes");
  hpBar.style.width = `${hpPct * 100}%`;
  hpBar.parentElement.classList.toggle("low", hpPct < 0.35);
  $(ids.hpText || "#hud-hp-text").textContent = `${Math.round(run.player.hp)}`;

  if (run.ready > 0) {
    const left = Math.ceil(run.ready);
    const label = left > 1 ? String(left) : "Já!";
    if (updateHud._lastReady !== left) {
      updateHud._lastReady = left;
      banner(label, "");
    }
    const readyTimeText = formatTime(run.duration);
    if (updateHud._lastTimerText !== readyTimeText) {
      updateHud._lastTimerText = readyTimeText;
      $(ids.timer || "#hud-timer").textContent = readyTimeText;
    }
    if (updateHud._lastScore !== "—") {
      updateHud._lastScore = "—";
      $(ids.p1Score || "#hud-score").textContent = "—";
    }
    return;
  }
  if (updateHud._lastReady !== undefined) {
    updateHud._lastReady = undefined;
    banner("Comece!", "good");
  }

  const timeLeftText = formatTime(run.timeLeft);
  if (updateHud._lastTimerText !== timeLeftText) {
    updateHud._lastTimerText = timeLeftText;
    $(ids.timer || "#hud-timer").textContent = timeLeftText;
    if (ids.timerMain) $(ids.timerMain).textContent = timeLeftText;
  }
  $(ids.timer || "#hud-timer").classList.toggle("is-low", run.timeLeft <= 10 && run.timeLeft > 0);

  // Placar de mortes no modo arena (VersusDrill) vs pontuação nos treinos
  const scoreEl = $(ids.p1Score || "#hud-score");
  const hasKills = typeof run.playerKills === "number" && typeof run.botKills === "number";
  if (hasKills) {
    const killText = `${run.playerKills} - ${run.botKills}`;
    if (updateHud._lastKillScore !== killText && scoreEl) {
      updateHud._lastKillScore = killText;
      scoreEl.textContent = killText;
    }
    const labelEl = scoreEl.previousElementSibling;
    if (labelEl && labelEl.textContent.includes("Pontos")) {
      labelEl.textContent = "Abates";
    }
    // Oculta o container "Pontos" do HUD global na arena (placar próprio em arena-kill-score)
    const hudScoreBox = scoreEl.closest ? scoreEl.closest('.hud-score') : scoreEl.parentElement;
    if (hudScoreBox) hudScoreBox.style.display = "none";
  } else {
    const result = run.result();
    const scoreText = String(result.score);
    if (updateHud._lastScore !== scoreText && scoreEl) {
      updateHud._lastScore = scoreText;
      scoreEl.textContent = scoreText;
    }
    const hudScoreBox = scoreEl.closest ? scoreEl.closest('.hud-score') : scoreEl.parentElement;
    if (hudScoreBox) hudScoreBox.style.display = "";
    if (ids.p2Score && run.player2 !== undefined && updateHud._lastP2Score !== run.player2Score) {
      updateHud._lastP2Score = run.player2Score;
      $(ids.p2Score).textContent = String(run.player2Score);
    }
  }

  const chips = run.hud();
  if (run.player.controller) {
    chips.unshift({ label: "Ordem", value: orderLabel(run.player.controller) });
  }
  const statsHtml = chips
    .map((c) => `<span class="stat-chip ${c.tone || ""}">${c.label}<b>${c.value}</b></span>`)
    .join("");
  if (updateHud._lastStatsHtml !== statsHtml) {
    updateHud._lastStatsHtml = statsHtml;
    $(ids.stats || "#hud-stats").innerHTML = statsHtml;
  }

  const coach = mobileCoach(run.coach ? run.coach() : "");
  if (updateHud._lastCoach !== coach) {
    updateHud._lastCoach = coach;
    const coachEl = $(ids.coach || "#hud-coach");
    coachEl.textContent = coach;
    coachEl.classList.toggle("is-alert", /incoming|Recue|Clique/.test(coach));
  }
}

// ── Detalhes internos do HUD (abilities/atributos) ────────────────────────

function renderAbilitiesHud(player, containerSelector) {
  const container = $(containerSelector);
  if (!container || !player.data?.spells) {
    if (container) container.innerHTML = "";
    return;
  }

  const spells = player.data.spells.filter(function (s) { return s.slot !== 'P'; });
  const slotsHtml = spells.map(function (spell) {
    return '<div class="ability-slot" data-slot="' + spell.slot + '">' +
      '<div class="cooldown-overlay ready" id="cd-' + spell.slot + '"></div>' +
      '<span class="key-hint">' + spell.slot + '</span>' +
    '</div>';
  }).join("");

  const hpMax = player.maxHp || 1;
  const hpPct = Math.max(0, Math.min(1, (player.hp ?? 0) / hpMax));
  const resMax = player.resourceMax || player.maxHp * 0.3;
  const resCur = player.resourceCur ?? resMax * 0.5;
  const resPct = Math.max(0, Math.min(1, resMax > 0 ? resCur / resMax : 0));

  container.innerHTML = '<div class="ability-row">' + slotsHtml + '</div>' +
    '<div class="hud-bars">' +
      '<div class="hud-bar"><div class="hud-bar-fill" style="width:' + (hpPct * 100).toFixed(1) + '%"></div><div class="hud-bar-text">' + Math.round(player.hp ?? 0) + '</div></div>' +
      '<div class="hud-bar"><div class="hud-bar-fill resource" style="width:' + (resPct * 100).toFixed(1) + '%"></div><div class="hud-bar-text">' + Math.round(resCur) + '</div></div>' +
    '</div>';

  // Botões mobile do cluster (fora de #hud-abilities) usam a mesma mira:
  // vincula direto os .wr-skill do DOM (sem clonar para dentro do HUD oculto).
  spells.forEach(function (spell) {
    // Slot desktop (dentro do HUD) + botão mobile do cluster (fora dele).
    const slotEls = [...container.querySelectorAll('[data-slot="' + spell.slot + '"]')];
    const wrBtn = document.querySelector('.wr-skill[data-slot="' + spell.slot + '"]');
    if (wrBtn && !slotEls.includes(wrBtn)) slotEls.push(wrBtn);
    for (const slot of slotEls) {
      const isTouch = slot.classList.contains("wr-skill");
      if (!isTouch) slot.style.background = getSpellBackground(spell);
      slot.style.pointerEvents = "auto";
      slot.title = spell.name + " — passe o mouse para ver o range, segure para mirar";
      if (slot.dataset.aimBound === "1") continue;
      slot.dataset.aimBound = "1";
      let hold = null;
      let holdPid = null;
      let origin = null;
      let dragged = false;
      const setHold = (v) => { slot.classList.toggle("is-aiming", v); };
      const release = (e) => {
        if (holdPid !== null && e?.pointerId != null && e.pointerId !== holdPid) return;
        const input = window.__hudInput;
        if (hold) {
          if (input) {
            input.abilityHeld[hold] = false;
            if (isTouch) {
              // Toque sem arrastar: auto-mira no inimigo mais próximo dentro
              // do alcance da própria habilidade (Wild Rift).
              if (!dragged) autoAimNearest(hudRun()?.player, hold);
              // Toque rápido (down+up entre dois frames): garante o cast.
              input.touchTapSlot = hold;
              input.touchTapAt = performance.now();
            }
          }
          hold = null;
        }
        origin = null;
        dragged = false;
        setHold(false);
        if (isTouch && e?.pointerId != null && slot.hasPointerCapture?.(e.pointerId)) {
          try { slot.releasePointerCapture(e.pointerId); } catch {}
        }
        holdPid = null;
      };
      if (!isTouch) {
        slot.addEventListener("mouseenter", () => { window.__hudInput && (window.__hudInput.aimHoverSlot = spell.slot); });
        slot.addEventListener("mouseleave", () => { window.__hudInput && (window.__hudInput.aimHoverSlot = null); });
      }
      slot.addEventListener("pointerdown", (e) => {
        // Multitouch: um dedo por botão; os outros botões/joystick seguem
        // funcionando com pointerIds independentes.
        if (holdPid !== null) return;
        e.preventDefault();
        holdPid = e.pointerId;
        hold = spell.slot;
        dragged = false;
        origin = { x: e.clientX, y: e.clientY };
        const input = window.__hudInput;
        if (input) {
          input.abilityHeld[spell.slot] = true;
          input.aimHoverSlot = null;
          // Direção inicial: facing do campeão (atualizada ao arrastar o dedo).
          if (isTouch) input.touchAim = { x: 0, y: 0 };
        }
        setHold(true);
        if (isTouch && slot.setPointerCapture) {
          try { slot.setPointerCapture(e.pointerId); } catch {}
        }
      });
      // Arrastar a partir do botão define a direção da habilidade (Wild Rift).
      slot.addEventListener("pointermove", (e) => {
        if (!isTouch || !hold || !origin) return;
        if (e.pointerId !== holdPid) return;
        const dx = e.clientX - origin.x;
        const dy = e.clientY - origin.y;
        if (Math.hypot(dx, dy) < 10) return;
        dragged = true;
        const input = window.__hudInput;
        const dir = screenDragToWorld(dx, dy);
        if (input && dir) input.touchAim = dir;
      });
      slot.addEventListener("pointerup", release);
      slot.addEventListener("pointercancel", release);
      if (!isTouch) slot.addEventListener("pointerleave", release);
      slot.addEventListener("contextmenu", (e) => e.preventDefault());
      if (isTouch) {
        // Fallback de multitouch: soltura fora do botão não pode prender a mira.
        window.addEventListener("pointerup", (e) => {
          if (holdPid !== null && e.pointerId === holdPid) release(e);
        });
        window.addEventListener("pointercancel", (e) => {
          if (holdPid !== null && e.pointerId === holdPid) release(e);
        });
      }
    }
  });
  // Mira segue o cursor mesmo fora do canvas (sobre o HUD): atualiza
  // input.mouse em todo pointermove global usando a projeção da cena.
  if (!window.__hudMouseBind) {
    window.__hudMouseBind = true;
    window.addEventListener("pointermove", (e) => {
      const input = window.__hudInput;
      if (!input) return;
      const scene = window.__hudScene;
      if (!scene?.clientToGround) return;
      try {
        const p = scene.clientToGround(e.clientX, e.clientY);
        if (p && Number.isFinite(p.x) && Number.isFinite(p.y)) input.mouse = { x: p.x, y: p.y };
      } catch {}
    }, { passive: true });
  }
  // Joystick analógico mobile (lado esquerdo da tela).
  bindTouchStick(container);
  // Ataque básico mobile (toque = auto-target; arrastar = seleção manual).
  bindAttackButton();
}

/**
 * Converte um arrasto em pixels (dx, dy) para uma direção unitária no chão
 * (x, y do mundo), usando a base da câmera. É o que faz a habilidade do
 * mobile seguir o dedo no botão — e não a direção em que o boneco anda.
 */
function screenDragToWorld(dx, dy) {
  const scene = window.__hudScene;
  const cam = scene?.camera;
  if (!cam?.matrixWorld?.elements) return null;
  cam.updateMatrixWorld?.();
  const m = cam.matrixWorld.elements;
  // right = coluna 0; up = coluna 1 (three.js, coluna-maior).
  const wx = m[0] * dx - m[4] * dy;
  const wz = m[2] * dx - m[6] * dy;
  const len = Math.hypot(wx, wz);
  if (len < 1e-4) return null;
  return { x: wx / len, y: wz / len };
}

let stickBound = false;
function bindTouchStick(container) {
  if (stickBound) return;
  stickBound = true;
  const coarse = window.matchMedia?.("(pointer: coarse)")?.matches;
  // Vive dentro do #global-hud para sumir junto com o HUD fora do jogo.
  const hudRoot = document.getElementById("global-hud") || document.body;
  let overlay = document.getElementById("touch-stick");
  if (!overlay) {
    overlay = document.createElement("div");
    overlay.id = "touch-stick";
    overlay.style.cssText = "position:fixed;left:18px;bottom:18px;width:110px;height:110px;border-radius:50%;background:rgba(20,30,44,.35);border:1.5px solid rgba(255,255,255,.25);z-index:40;display:" + (coarse ? "block" : "none") + ";touch-action:none;pointer-events:auto;";
    overlay.innerHTML = '<div id="touch-nub" style="position:absolute;left:38px;top:38px;width:34px;height:34px;border-radius:50%;background:rgba(255,255,255,.55);"></div>';
  }
  if (overlay.parentElement !== hudRoot) hudRoot.appendChild(overlay);
  const zone = document.getElementById("touch-stick-zone");
  const nub = overlay.querySelector("#touch-nub");
  let pid = null;
  let captureEl = null;

  const resetBase = () => {
    overlay.style.left = "18px";
    overlay.style.bottom = "18px";
  };

  const start = (e, captureTarget) => {
    // Multitouch real: cada controle ignora ponteiros que não são o seu.
    if (pid !== null) return;
    pid = e.pointerId;
    captureEl = captureTarget;
    const r = overlay.getBoundingClientRect();
    const half = r.width / 2;
    // Toque fora do desenho: o stick nasce no ponto tocado (área do joystick).
    if (e.currentTarget === zone) {
      const cx = Math.max(half + 8, Math.min(window.innerWidth - half - 8, e.clientX));
      const cy = Math.max(half + 8, Math.min(window.innerHeight - half - 8, e.clientY));
      overlay.style.left = (cx - half) + "px";
      overlay.style.bottom = (window.innerHeight - cy - half) + "px";
    }
    nub.style.transform = "translate(0,0)";
    overlay.classList.add("is-active");
    window.__hudInput && (window.__hudInput.analog = null);
    try { captureTarget.setPointerCapture(pid); } catch {}
    e.preventDefault();
  };

  const move = (e) => {
    if (pid === null || e.pointerId !== pid) return;
    const r = overlay.getBoundingClientRect();
    let dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
    let dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
    const mag = Math.hypot(dx, dy);
    if (mag > 1) { dx /= mag; dy /= mag; }
    nub.style.transform = `translate(${dx * 36}px, ${dy * 36}px)`;
    window.__hudInput && (window.__hudInput.analog = Math.hypot(dx, dy) > 0.15 ? { x: dx, y: dy } : null);
  };

  const end = (e) => {
    if (e && e.pointerId != null && pid !== null && e.pointerId !== pid) return;
    pid = null;
    overlay.classList.remove("is-active");
    nub.style.transform = "translate(0,0)";
    window.__hudInput && (window.__hudInput.analog = null);
    if (e?.pointerId != null && captureEl?.hasPointerCapture?.(e.pointerId)) {
      try { captureEl.releasePointerCapture(e.pointerId); } catch {}
    }
    captureEl = null;
    resetBase();
  };

  for (const el of [overlay, zone]) {
    if (!el) continue;
    el.addEventListener("pointerdown", (e) => start(e, el));
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", end);
    el.addEventListener("pointercancel", end);
  }
  // Fallback: soltura fora da zona não pode deixar o analógico "preso".
  window.addEventListener("pointerup", (e) => {
    if (pid !== null && e.pointerId === pid) end(e);
  });
  window.addEventListener("pointercancel", (e) => {
    if (pid !== null && e.pointerId === pid) end(e);
  });
}

/**
 * Mobile: toque no botão da habilidade sem arrastar mira automaticamente no
 * inimigo mais próximo dentro do alcance da própria habilidade. Retorna o
 * alvo escolhido (ou null). `self` não precisa de direção.
 */
function autoAimNearest(player, slot) {
  const input = window.__hudInput;
  const run = hudRun();
  const spell = player?.spells?.get?.(slot)
    || player?.data?.spells?.find?.((s) => s.slot === slot);
  if (!input || !player || !run?.world?.nearest || !spell) return null;
  if (spell.shape === "self") return null;
  const range = spell.range ?? spell.length ?? 800;
  if (!(range > 0)) return null;
  // +60: alcance de borda a borda (o alvo tem raio próprio).
  const target = run.world.nearest(
    player.x, player.y, range + 60,
    (u) => u && u.alive && u.team === "enemy",
  );
  if (!target) return null;
  const dx = target.x - player.x;
  const dy = target.y - player.y;
  const d = Math.hypot(dx, dy) || 1;
  // `distance` faz a mira cair no alvo (círculo) em vez de no alcance máximo.
  input.touchAim = { x: dx / d, y: dy / d, distance: d };
  return target;
}

/* ─────────────── Ataque básico mobile (Wild Rift) ───────────────
 * Toque simples  : ataca o inimigo mais próximo dentro do alcance.
 * Pressionar+drag: entra em seleção manual, mostra linha/anel no alvo e
 *                  confirma o ataque ao soltar.
 * O ataque NUNCA move o campeão: target lock com controller.lockTarget()
 * (chase: false). A distância é controlada pelo joystick.
 */
let attackBound = false;
let aaPointer = null;
let aaOrigin = null;
let aaDragging = false;
let aaCandidate = null;

function hudRun() {
  return window.__trainer?.session?.run || null;
}

function isEnemyUnit(u) {
  return u && u.alive && u.team === "enemy";
}

function canReach(player, unit, scale = 0.98) {
  if (!player || !unit) return false;
  return Math.hypot(unit.x - player.x, unit.y - player.y) <= (player.attackRange || 0) * scale;
}

function setMobileLock(player, unit) {
  if (!player?.controller || !unit) return;
  player.mobileLock = unit;
  // Marca o instante da trava: o AA desta trava é o próximo ataque iniciado.
  player.mobileLockSerial = player.attackSerial || 0;
  player.controller.lockTarget(unit);
  player.faceTowards(unit.x, unit.y);
  try { window.__hudScene?.setMobileTarget?.(unit, 0xffc857); } catch {}
}

/** Confirma o alvo escolhido pelo arrasto (inimigos próximos: ataca ao entrar no alcance). */
function pickDragTarget(player, run, clientX, clientY) {
  const scene = window.__hudScene;
  if (!scene?.clientToGround || !run?.world?.nearest) return null;
  const p = scene.clientToGround(clientX, clientY);
  if (!p || !Number.isFinite(p.x) || !Number.isFinite(p.y)) return null;
  const radius = Math.max(130, (player.attackRange || 550) * 0.3);
  return run.world.nearest(
    p.x, p.y, radius,
    (u) => isEnemyUnit(u) && canReach(player, u, 1.75),
  );
}

function bindAttackButton() {
  if (attackBound) return;
  if (!window.matchMedia?.("(pointer: coarse)")?.matches) return;
  const btn = document.getElementById("wr-attack");
  if (!btn) return;
  attackBound = true;
  const line = document.getElementById("wr-aim-line");

  const hideLine = () => {
    aaDragging = false;
    aaCandidate = null;
    if (line) line.classList.remove("is-on");
    btn.classList.remove("is-aiming");
    try { window.__hudScene?.setMobileTarget?.(null); } catch {}
    // Some o anel de alcance ao soltar o AA.
    try { window.__hudScene?.setAttackRangeVisible?.(false); } catch {}
  };

  const updateDrag = (clientX, clientY) => {
    const dx = clientX - aaOrigin.x;
    const dy = clientY - aaOrigin.y;
    const len = Math.hypot(dx, dy);
    if (line) {
      line.style.width = Math.min(170, len) + "px";
      line.style.transform = "rotate(" + Math.atan2(dy, dx) + "rad)";
      line.classList.toggle("is-on", len > 12);
    }
    const run = hudRun();
    const player = run?.player;
    if (!player) return;
    aaCandidate = pickDragTarget(player, run, clientX, clientY);
    try { window.__hudScene?.setMobileTarget?.(aaCandidate, 0xffc857); } catch {}
  };

  const emitNoTarget = () => {
    btn.classList.remove("is-no-target");
    // reinicia a animação
    void btn.offsetWidth;
    btn.classList.add("is-no-target");
    clearTimeout(btn._noTargetTimer);
    btn._noTargetTimer = setTimeout(() => btn.classList.remove("is-no-target"), 320);
  };

  const tapAttack = () => {
    const run = hudRun();
    const player = run?.player;
    if (!player?.alive || !player.controller) return;
    if (run.ready > 0) return; // countdown: ainda não vale atacar
    const lock = player.mobileLock;
    // Target lock vivo e no alcance continua sendo a prioridade.
    if (isEnemyUnit(lock) && canReach(player, lock, 0.98)) {
      player.controller.lockTarget(lock);
      return;
    }
    const nearest = run.world?.nearest
      ? run.world.nearest(player.x, player.y, (player.attackRange || 0) * 0.98, isEnemyUnit)
      : null;
    if (nearest) {
      setMobileLock(player, nearest);
      return;
    }
    // Sem alvo no alcance: NÃO persegue. O jogador aproxima com o joystick.
    emitNoTarget();
  };

  btn.addEventListener("pointerdown", (e) => {
    if (aaPointer !== null) return; // um dedo por botão (os outros controles são independentes)
    e.preventDefault();
    e.stopPropagation();
    aaPointer = e.pointerId;
    aaOrigin = { x: e.clientX, y: e.clientY };
    aaDragging = false;
    aaCandidate = null;
    btn.classList.add("is-aiming");
    // Wild Rift: pressionar o AA mostra o alcance de ataque do campeão.
    try { window.__hudScene?.setAttackRangeVisible?.(true); } catch {}
    try { btn.setPointerCapture(e.pointerId); } catch {}
  });

  btn.addEventListener("pointermove", (e) => {
    if (e.pointerId !== aaPointer || !aaOrigin) return;
    const dx = e.clientX - aaOrigin.x;
    const dy = e.clientY - aaOrigin.y;
    if (!aaDragging && Math.hypot(dx, dy) > 12) aaDragging = true;
    if (aaDragging) updateDrag(e.clientX, e.clientY);
  });

  const finish = (e, cancelled) => {
    if (e?.pointerId != null && aaPointer !== null && e.pointerId !== aaPointer) return;
    const wasDragging = aaDragging;
    const candidate = aaCandidate;
    const run = hudRun();
    const player = run?.player;
    if (e?.pointerId != null && btn.hasPointerCapture?.(e.pointerId)) {
      try { btn.releasePointerCapture(e.pointerId); } catch {}
    }
    aaPointer = null;
    aaOrigin = null;
    hideLine();
    if (cancelled || !player || run.ready > 0) return;
    if (wasDragging) {
      if (candidate) setMobileLock(player, candidate);
    } else {
      tapAttack();
    }
  };
  btn.addEventListener("pointerup", (e) => finish(e, false));
  btn.addEventListener("pointercancel", (e) => finish(e, true));
  btn.addEventListener("contextmenu", (e) => e.preventDefault());

  // Se o pointer capture falhar, o pointerup pode chegar fora do botão.
  // O listener de bolha roda depois do handler do botão (sem duplicar).
  window.addEventListener("pointerup", (e) => {
    if (aaPointer !== null && e.pointerId === aaPointer) finish(e, false);
  });
  window.addEventListener("pointercancel", (e) => {
    if (aaPointer !== null && e.pointerId === aaPointer) finish(e, true);
  });
}

/** Cooldown/disponibilidade do AA + target lock, chamado a cada frame. */
function updateMobileCombat(run) {
  if (!window.matchMedia?.("(pointer: coarse)")?.matches) return;
  bindAttackButton();
  const player = run?.player;
  const btn = document.getElementById("wr-attack");
  if (!btn || !player) return;

  const period = Math.max(0.05, (player.attackPeriod || 0.625) / ((player.buffAttackSpeed || 1) * (player.debuffAttackSpeed || 1)));
  const cd = Math.max(0, player.attackTimer || 0);
  const ready = typeof player.canAttack === "function" ? player.canAttack() : cd <= 0;
  btn.classList.toggle("is-ready", ready);
  const cdEl = document.getElementById("wr-attack-cd");
  if (cdEl) {
    if (cd > 0.02) {
      const pct = Math.max(0, Math.min(1, cd / period));
      cdEl.style.background = "conic-gradient(rgba(4,8,14,.72) " + (pct * 360).toFixed(1) + "deg, rgba(4,8,14,0) 0)";
      cdEl.textContent = cd >= 0.45 ? String(Math.ceil(cd)) : "";
      cdEl.classList.add("is-on");
    } else {
      cdEl.textContent = "";
      cdEl.style.background = "";
      cdEl.classList.remove("is-on");
    }
  }

  // Target lock: UM ataque por toque (ritmo do kiting).
  // O foco acompanha o swing e é liberado quando o golpe sai e o AA entra em
  // cooldown — sem auto-repeat enquanto o alvo continua no alcance.
  let lock = player.mobileLock;
  const lockValid = player.alive && isEnemyUnit(lock)
    && run.world?.units?.includes(lock) !== false
    && Math.hypot(lock.x - player.x, lock.y - player.y) <= (player.attackRange || 0) * 3;
  if (lock && !lockValid) {
    player.mobileLock = null;
    if (player.controller?.order?.kind === "attack" && player.controller.order.target === lock) {
      player.controller.stop();
    }
    lock = null;
  } else if (lock) {
    const attacked = (player.attackSerial || 0) > (player.mobileLockSerial || 0);
    if (attacked && (player.casting || 0) <= 0) {
      // Golpe já resolveu e o cooldown está correndo: solta foco e ordem.
      player.mobileLock = null;
      if (player.controller?.order?.kind === "attack" && player.controller.order.target === lock) {
        player.controller.stop();
      }
      lock = null;
    }
  }
  const showTarget = aaDragging ? aaCandidate : (lockValid ? lock : null);
  try { window.__hudScene?.setMobileTarget?.(showTarget, aaDragging ? 0xffc857 : 0xffb454); } catch {}
}

function getSpellBackground(spell) {
  const colors = {
    'linear': 'linear-gradient(135deg, #4ea1ff, #2b6fbd)',
    'circle': 'linear-gradient(135deg, #ffb454, #e67e22)',
    'cone': 'linear-gradient(135deg, #46d39a, #2ecc71)',
    'self': 'linear-gradient(135deg, #c8aa6e, #b8860b)'
  };
  return colors[spell.shape] || 'linear-gradient(135deg, #666, #444)';
}

function updateAbilitiesCooldowns(player, containerSelector) {
  if (!player.data?.spells) return;

  const container = $(containerSelector);
  if (!container) return;

  for (const spell of player.data.spells.filter(function (s) { return s.slot !== 'P'; })) {
    const cd = player.abilityCooldowns[spell.slot] || 0;
    const slotEl = container.querySelector('[data-slot="' + spell.slot + '"]');
    const overlay = slotEl ? slotEl.querySelector('.cooldown-overlay') : null;
    if (overlay) {
      if (cd > 0) {
        overlay.textContent = String(Math.ceil(cd));
        overlay.classList.remove('ready');
      } else {
        overlay.classList.add('ready');
      }
    }

    // Cluster mobile (fora de #hud-abilities, que fica oculto no celular):
    // recarga + estado de disponibilidade no próprio botão Q/W/E/R.
    const wrBtn = document.querySelector('.wr-skill[data-slot="' + spell.slot + '"]');
    if (wrBtn) {
      const wrCd = wrBtn.querySelector('.wr-skill-cd');
      wrBtn.classList.toggle('is-cooling', cd > 0);
      if (wrCd) {
        if (cd > 0) {
          wrCd.textContent = String(Math.ceil(cd));
          wrCd.classList.add('is-on');
        } else {
          wrCd.textContent = '';
          wrCd.classList.remove('is-on');
        }
      }
    }
  }
}

function renderAttributesHud(player, containerSelector) {
  const outer = $(containerSelector);
  if (!outer) return;
  const container = outer.querySelector('.attr-grid') || outer;
  if (!container) return;

  const s = player.data?.stats || {};
  const mods = player.statModifiers || {};
  const buffAtkSpd = (player.buffAttackSpeed || 1) * (player.debuffAttackSpeed || 1);
  const buffMovSpd = (player.buffMoveSpeed || 1) * (player.debuffMoveSpeed || 1);
  const baseRange = s.attackRange || 0;
  const curRange = typeof player.attackRange === "number" ? player.attackRange : baseRange;
  const pctOf = (key, base, cur) => Math.round(((cur / Math.max(base, 1)) - 1) * 100);

  const attrs = [
    { key: 'health', icon: '❤️', label: 'Vida', value: Math.round(s.health || 0) },
    { key: 'attackDamage', icon: '⚔️', label: 'Dano', value: Math.round(s.attackDamage || 0) },
    { key: 'attackRange', icon: '🎯', label: 'Alcance', value: Math.round(curRange) },
    { key: 'attackSpeed', icon: '🏹', label: 'AA/s', value: ((1 / (s.attackPeriod || 0.625)) * buffAtkSpd).toFixed(2) },
    { key: 'attackCastTime', icon: '⏱️', label: 'Windup', value: Math.round((s.attackCastTime || 0.3) * 1000) + 'ms' },
    { key: 'movementSpeed', icon: '👟', label: 'Vel. Mov', value: Math.round((s.movementSpeed || 0) * buffMovSpd) },
    { key: 'projectileSpeed', icon: '🚀', label: 'Vel. Proj', value: Math.round(s.projectileSpeed || 0) },
    { key: 'armor', icon: '🛡️', label: 'Armadura', value: Math.round(s.armor || 0) },
    { key: 'magicResistance', icon: '🔮', label: 'Res. Mág', value: Math.round(s.magicResistance || 0) },
  ];

  container.innerHTML = attrs.map(function (a) {
    let pct;
    if (a.key === 'attackRange') {
      pct = pctOf(a.key, baseRange, curRange);
    } else {
      pct = Math.round(((mods[a.key] ?? 1) - 1) * 100);
    }
    let tone = 'neutral';
    if (pct > 0) tone = 'positive';
    else if (pct < 0) tone = 'negative';
    return '<div class="attr-item" title="' + a.label + ': ' + a.value + ' (' + (pct >= 0 ? '+' : '') + pct + '%)">' +
      '<span class="attr-icon">' + a.icon + '</span>' +
      '<span class="attr-value ' + tone + '">' + a.value + '</span>' +
      '<span class="attr-pct ' + tone + '">(' + (pct >= 0 ? '+' : '') + pct + '%)</span>' +
    '</div>';
  }).join('');
}

function updateAttributesHud(player, containerSelector) {
  const outer = $(containerSelector);
  if (!outer) return;
  const container = outer.querySelector('.attr-grid') || outer;
  if (!container) return;

  const items = container.querySelectorAll('.attr-item');
  if (items.length === 0) return;

  const s = player.data?.stats || {};
  const mods = player.statModifiers || {};
  const buffAtkSpd = (player.buffAttackSpeed || 1) * (player.debuffAttackSpeed || 1);
  const buffMovSpd = (player.buffMoveSpeed || 1) * (player.debuffMoveSpeed || 1);
  const baseRange = s.attackRange || 0;
  const curRange = typeof player.attackRange === "number" ? player.attackRange : baseRange;
  const pctOf = (key, base, cur) => Math.round(((cur / Math.max(base, 1)) - 1) * 100);

  const attrs = [
    { key: 'health', value: Math.round(s.health || 0) },
    { key: 'attackDamage', value: Math.round(s.attackDamage || 0) },
    { key: 'attackRange', value: Math.round(curRange) },
    { key: 'attackSpeed', value: ((1 / (s.attackPeriod || 0.625)) * buffAtkSpd).toFixed(2) },
    { key: 'attackCastTime', value: Math.round((s.attackCastTime || 0.3) * 1000) + 'ms' },
    { key: 'movementSpeed', value: Math.round((s.movementSpeed || 0) * buffMovSpd) },
    { key: 'projectileSpeed', value: Math.round(s.projectileSpeed || 0) },
    { key: 'armor', value: Math.round(s.armor || 0) },
    { key: 'magicResistance', value: Math.round(s.magicResistance || 0) },
  ];

  const sig = attrs.map((a) => `${a.key}:${a.value}`).join("|");
  if (updateAttributesHud._lastSig === sig) return;
  updateAttributesHud._lastSig = sig;

  attrs.forEach(function (a, i) {
    const item = items[i];
    if (!item) return;
    const valueEl = item.querySelector('.attr-value');
    const pctEl = item.querySelector('.attr-pct');
    let pct;
    let tone = 'neutral';
    if (a.key === 'attackRange') {
      pct = pctOf(a.key, baseRange, curRange);
    } else {
      pct = Math.round(((mods[a.key] ?? 1) - 1) * 100);
    }
    if (pct > 0) tone = 'positive';
    else if (pct < 0) tone = 'negative';
    if (valueEl) {
      valueEl.textContent = a.value;
      valueEl.className = 'attr-value ' + tone;
    }
    if (pctEl) pctEl.textContent = '(' + (pct >= 0 ? '+' : '') + pct + '%)';
  });
}
