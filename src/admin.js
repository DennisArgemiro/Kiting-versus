/**
 * Admin screen — Kiting Versus
 * Interface visual completa para gerenciar conteúdos do jogo.
 * Nenhum editor JSON: tudo via formulários, selects, toggles e inputs visuais.
 */
import { config, DEFAULTS } from "./config.js";
import { SERVER_URL, getToken } from "./api.js";

/* ───────────────────────── estado ───────────────────────── */
const TABS = [
  { id: "overview",  label: "Visão Geral",   icon: "📊" },
  { id: "champions", label: "Campeões",      icon: "🦸" },
  { id: "arena",     label: "Arena / Modos", icon: "⚔️" },
  { id: "powerups",  label: "Power-ups",     icon: "⚡" },
  { id: "users",     label: "Usuários",      icon: "👥" },
  { id: "drills",    label: "Treinos",       icon: "🏋️" },
  { id: "config",    label: "Config Global", icon: "⚙️" },
];

let view = { tab: "overview", champion: "", drill: "" };
let dirty = false;

/* ───────────────────────── helpers DOM ───────────────────────── */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

function section(title, caption) {
  const el = document.createElement("section");
  el.className = "admin-section";
  const head = document.createElement("div");
  head.className = "admin-section-head";
  head.innerHTML = `<h3>${escapeHtml(title)}</h3>${caption ? `<p class="admin-caption">${escapeHtml(caption)}</p>` : ""}`;
  el.appendChild(head);
  return el;
}

function fieldGrid(...fields) {
  const grid = document.createElement("div");
  grid.className = "admin-grid";
  grid.append(...fields.filter(Boolean));
  return grid;
}

function numeric({ label, value, placeholder, min, max, step = 1, unit = "", onSet, hint }) {
  const wrap = document.createElement("label");
  wrap.className = "admin-field";

  const head = document.createElement("span");
  head.className = "admin-field-label";
  head.textContent = label;
  if (unit) {
    const em = document.createElement("em");
    em.textContent = `(${unit})`;
    head.append(" ", em);
  }

  const row = document.createElement("div");
  row.className = "admin-input-row";

  const input = document.createElement("input");
  input.type = "number";
  input.className = "admin-input";
  input.min = String(min);
  input.max = String(max);
  input.step = String(step);
  input.placeholder = placeholder === null || placeholder === undefined ? "" : String(placeholder);
  input.value = value === null || value === undefined ? "" : String(value);
  input.setAttribute("aria-label", label);

  const clear = document.createElement("button");
  clear.type = "button";
  clear.className = "admin-clear";
  clear.textContent = "↺";
  clear.title = `Voltar ao padrão${placeholder !== undefined && placeholder !== null ? ` (${placeholder})` : ""}`;

  const applyValue = (raw, fromClear) => {
    if (fromClear || raw === "") {
      input.value = "";
      commit(() => onSet(null));
      after?.();
      return;
    }
    const parsed = Number(raw);
    if (!Number.isFinite(parsed)) {
      input.value = value === null || value === undefined ? "" : String(value);
      return;
    }
    const next = clamp(parsed, min, max);
    input.value = String(next);
    commit(() => onSet(next));
    after?.();
  };

  input.addEventListener("change", () => applyValue(input.value.trim(), false));
  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      applyValue(input.value.trim(), false);
      input.blur();
    }
  });
  clear.addEventListener("click", () => applyValue("", true));

  row.append(input, clear);
  wrap.append(head, row);
  if (hint) {
    const small = document.createElement("small");
    small.className = "admin-field-hint";
    small.textContent = hint;
    wrap.appendChild(small);
  }
  return wrap;
}

function toggle({ label, hint, checked, onSet }) {
  const wrap = document.createElement("label");
  wrap.className = "admin-toggle";
  const input = document.createElement("input");
  input.type = "checkbox";
  input.checked = checked;
  input.addEventListener("change", () => commit(() => onSet(input.checked)));
  const text = document.createElement("span");
  text.textContent = label;
  wrap.append(input, text);
  if (hint) {
    const small = document.createElement("small");
    small.className = "admin-field-hint";
    small.textContent = hint;
    wrap.appendChild(small);
  }
  return wrap;
}

function selectField({ label, value, options, onSet, hint }) {
  const wrap = document.createElement("label");
  wrap.className = "admin-field";

  const head = document.createElement("span");
  head.className = "admin-field-label";
  head.textContent = label;
  wrap.appendChild(head);

  const sel = document.createElement("select");
  sel.className = "admin-select";
  for (const [val, txt] of options) {
    const opt = document.createElement("option");
    opt.value = val;
    opt.textContent = txt;
    sel.appendChild(opt);
  }
  sel.value = value === null || value === undefined ? "" : String(value);
  sel.addEventListener("change", () => commit(() => onSet(sel.value === "" ? null : sel.value)));

  wrap.appendChild(sel);
  if (hint) {
    const small = document.createElement("small");
    small.className = "admin-field-hint";
    small.textContent = hint;
    wrap.appendChild(small);
  }
  return wrap;
}

function resetButton(label, action) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "btn btn-ghost btn-sm";
  btn.textContent = label;
  btn.addEventListener("click", () => {
    commit(action);
    render();
  });
  return btn;
}

function clamp(v, min, max) { return Math.min(max, Math.max(min, v)); }

/* ───────────────────────── API ───────────────────────── */
async function apiGet(path) {
  const res = await fetch(SERVER_URL() + path, {
    headers: { "Authorization": `Bearer ${getToken()}` },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}
async function apiPost(path, body) {
  const res = await fetch(SERVER_URL() + path, {
    method: "POST",
    headers: { "Content-Type": "application/json", "Authorization": `Bearer ${getToken()}` },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}
async function apiPut(path, body) {
  const res = await fetch(SERVER_URL() + path, {
    method: "PUT",
    headers: { "Content-Type": "application/json", "Authorization": `Bearer ${getToken()}` },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}
async function apiDelete(path) {
  const res = await fetch(SERVER_URL() + path, {
    method: "DELETE",
    headers: { "Authorization": `Bearer ${getToken()}` },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

function commit(mutate) {
  mutate();
  dirty = true;
  flash("Alterações aplicadas ✓");
}

let flashTimer = 0;
function flash(text) {
  const el = $("#admin-flash");
  if (!el) return;
  el.textContent = text;
  el.classList.add("show");
  el.classList.remove("bad");
  clearTimeout(flashTimer);
  flashTimer = setTimeout(() => el.classList.remove("show"), 1800);
}

function errFlash(text) {
  const el = $("#admin-flash");
  if (!el) return;
  el.textContent = text;
  el.classList.add("show", "bad");
  clearTimeout(flashTimer);
  flashTimer = setTimeout(() => el.classList.remove("show", "bad"), 2500);
}

/* ───────────────────────── render ───────────────────────── */
export function createAdmin({ app, onApply }) {
  const tabsEl = document.querySelector("#admin-tabs");
  const bodyEl = document.querySelector("#admin-body");

  function render() {
    if (!bodyEl) return;
    bodyEl.innerHTML = "";

    const header = document.createElement("div");
    header.className = "admin-header";
    const brand = document.createElement("div");
    brand.className = "admin-brand";
    brand.innerHTML = `<span class="brand-mark">SG</span><div><div class="brand-title">Admin</div><div class="brand-sub">Kiting Versus — Controle do Servidor</div></div>`;

    const nav = document.createElement("nav");
    nav.className = "admin-nav";
    for (const t of TABS) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = `admin-tab${view.tab === t.id ? " is-active" : ""}`;
      b.innerHTML = `<span class="tab-icon">${t.icon}</span><span class="tab-label">${t.label}</span>`;
      b.addEventListener("click", () => {
        view.tab = t.id;
        render();
      });
      nav.appendChild(b);
    }

    header.append(brand, nav);
    bodyEl.appendChild(header);

    const flashDiv = document.createElement("div");
    flashDiv.id = "admin-flash";
    flashDiv.className = "admin-flash";
    bodyEl.appendChild(flashDiv);

    const content = document.createElement("div");
    content.className = "admin-content";

    switch (view.tab) {
      case "overview":   renderOverview(content); break;
      case "champions":  renderChampions(content); break;
      case "arena":      renderArena(content); break;
      case "powerups":   renderPowerups(content); break;
      case "users":      renderUsers(content); break;
      case "drills":     renderDrills(content); break;
      case "config":     renderConfig(content); break;
    }

    bodyEl.appendChild(content);
  }

  /* ───────── Campeões ───────── */
  async function renderChampions(container) {
    const sec = section("Campeões", "Edite atributos de cada campeão. Alterações são salvas no servidor.");
    container.appendChild(sec);

    let championsCache;
    try {
      championsCache = await apiGet("/api/champions");
    } catch (e) {
      championsCache = app.champions.map(c => ({ alias: c.alias, name: c.name, data: c.stats || {} }));
      errFlash("Não foi possível carregar campeões do servidor. Usando dados locais.");
    }

    const toolbar = document.createElement("div");
    toolbar.className = "admin-toolbar";
    const select = document.createElement("select");
    select.className = "admin-select";
    for (const c of championsCache) {
      const option = document.createElement("option");
      option.value = c.alias;
      option.textContent = c.name;
      select.appendChild(option);
    }
    if (!view.champion && championsCache[0]) view.champion = championsCache[0].alias;
    select.value = view.champion;
    select.addEventListener("change", () => { view.champion = select.value; render(); });

    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "btn btn-primary";
    addBtn.textContent = "➕ Novo Campeão";
    addBtn.addEventListener("click", () => {
      view.champion = "";
      renderChampionEditor(content, championsCache, null);
    });

    toolbar.append(select, addBtn);
    sec.appendChild(toolbar);

    const champ = championsCache.find(c => c.alias === view.champion) || championsCache[0];
    if (!champ) {
      const empty = section("Campeões", "Nenhum campeão disponível.");
      container.appendChild(empty);
      return;
    }
    renderChampionEditor(content, championsCache, champ);
  }

  function renderChampionEditor(container, championsCache, champ) {
    const sec = section(
      champ ? `Editar: ${champ.name}` : "Novo Campeão",
      "Preencha os atributos do campeão. Valores são multiplicadores sobre o valor base do jogo."
    );
    container.appendChild(sec);

    const data = champ ? (champ.data || {}) : {};
    const stats = data.stats || {};

    const fields = fieldGrid(
      numeric({
        label: "Vida ×", unit: "%", min: -90, max: 400, step: 5,
        value: stats.health !== undefined ? (stats.health / (app.champions.find(c => c.alias === view.champion)?.stats?.health || 1) - 1) * 100 : null,
        placeholder: 0,
        onSet: (v) => saveChampionField(view.champion, "health", v === null ? null : 1 + v / 100),
      }),
      numeric({
        label: "Dano de Ataque ×", unit: "%", min: -90, max: 400, step: 5,
        value: stats.attackDamage !== undefined ? (stats.attackDamage / (app.champions.find(c => c.alias === view.champion)?.stats?.attackDamage || 1) - 1) * 100 : null,
        placeholder: 0,
        onSet: (v) => saveChampionField(view.champion, "attackDamage", v === null ? null : 1 + v / 100),
      }),
      numeric({
        label: "Alcance ×", unit: "%", min: -50, max: 100, step: 5,
        value: stats.attackRange !== undefined ? (stats.attackRange / (app.champions.find(c => c.alias === view.champion)?.stats?.attackRange || 1) - 1) * 100 : null,
        placeholder: 0,
        onSet: (v) => saveChampionField(view.champion, "attackRange", v === null ? null : 1 + v / 100),
      }),
      numeric({
        label: "Vel. Movimento ×", unit: "%", min: -50, max: 100, step: 5,
        value: stats.movementSpeed !== undefined ? (stats.movementSpeed / (app.champions.find(c => c.alias === view.champion)?.stats?.movementSpeed || 1) - 1) * 100 : null,
        placeholder: 0,
        onSet: (v) => saveChampionField(view.champion, "movementSpeed", v === null ? null : 1 + v / 100),
      }),
      numeric({
        label: "Vel. Projétil ×", unit: "%", min: -50, max: 100, step: 5,
        value: stats.projectileSpeed !== undefined ? (stats.projectileSpeed / (app.champions.find(c => c.alias === view.champion)?.stats?.projectileSpeed || 1) - 1) * 100 : null,
        placeholder: 0,
        onSet: (v) => saveChampionField(view.champion, "projectileSpeed", v === null ? null : 1 + v / 100),
      }),
      numeric({
        label: "Armadura ×", unit: "%", min: -90, max: 400, step: 5,
        value: stats.armor !== undefined ? (stats.armor / (app.champions.find(c => c.alias === view.champion)?.stats?.armor || 1) - 1) * 100 : null,
        placeholder: 0,
        onSet: (v) => saveChampionField(view.champion, "armor", v === null ? null : 1 + v / 100),
      }),
      numeric({
        label: "Res. Mágica ×", unit: "%", min: -90, max: 400, step: 5,
        value: stats.magicResistance !== undefined ? (stats.magicResistance / (app.champions.find(c => c.alias === view.champion)?.stats?.magicResistance || 1) - 1) * 100 : null,
        placeholder: 0,
        onSet: (v) => saveChampionField(view.champion, "magicResistance", v === null ? null : 1 + v / 100),
      }),
    );
    sec.appendChild(fields);

    const actions = document.createElement("div");
    actions.className = "admin-actions";
    actions.append(resetButton("Restaurar Padrão", () => {
      saveChampionField(view.champion, null);
    }));
    sec.appendChild(actions);
  }

  async function saveChampionField(alias, field, value) {
    try {
      const current = await apiGet(`/api/champions/${encodeURIComponent(alias)}`);
      const data = { ...current.data };
      data.stats = { ...(data.stats || {}) };
      if (field === null) {
        delete data.stats;
      } else if (value === null) {
        delete data.stats[field];
        if (Object.keys(data.stats).length === 0) delete data.stats;
      } else {
        data.stats[field] = value;
      }
      await apiPut(`/api/champions/${encodeURIComponent(alias)}`, data);
      flash("Campeão salvo");
      render();
    } catch (e) {
      errFlash(`Erro: ${e.message}`);
    }
  }

  /* ───────── Arena / Modos ───────── */
  async function renderArena(container) {
    const sec = section("Arena / Modos de Jogo", "Ajustes globais do modo Arena: tempo, vida, comportamento e power-ups.");
    container.appendChild(sec);

    let arenaSettings;
    try {
      const { config: serverConfig } = await apiGet("/api/config");
      arenaSettings = serverConfig?.arenaSettings || DEFAULTS.arenaSettings || {};
    } catch (e) {
      arenaSettings = DEFAULTS.arenaSettings || {};
      errFlash("Não foi possível carregar config da arena. Usando padrões locais.");
    }

    const grid = fieldGrid(
      numeric({
        label: "Pontuação Máxima", min: 1, max: 50, step: 1,
        value: arenaSettings.maxScore, placeholder: 10,
        onSet: (v) => saveArena({ ...arenaSettings, maxScore: v ?? 10 }),
      }),
      numeric({
        label: "Duração (segundos)", min: 30, max: 900, step: 10,
        value: arenaSettings.duration, placeholder: 300,
        onSet: (v) => saveArena({ ...arenaSettings, duration: v ?? 300 }),
      }),
      numeric({
        label: "Vida do Player ×", min: 0.1, max: 10, step: 0.1,
        value: arenaSettings.playerHpScale, placeholder: 1,
        onSet: (v) => saveArena({ ...arenaSettings, playerHpScale: v ?? 1 }),
      }),
      numeric({
        label: "Vida do Dummy ×", min: 0.1, max: 10, step: 0.1,
        value: arenaSettings.enemyHpScale, placeholder: 1,
        onSet: (v) => saveArena({ ...arenaSettings, enemyHpScale: v ?? 1 }),
      }),
      numeric({
        label: "Vel. Ataque Player ×", min: 0.1, max: 5, step: 0.05,
        value: arenaSettings.playerAtkScale, placeholder: 1,
        onSet: (v) => saveArena({ ...arenaSettings, playerAtkScale: v ?? 1 }),
      }),
      toggle({
        label: "Inimigo se Move",
        hint: "Se desativado, o dummy fica parado (apenas atira).",
        checked: arenaSettings.enemyMove !== false,
        onSet: (checked) => saveArena({ ...arenaSettings, enemyMove: checked }),
      }),
      toggle({
        label: "Power-ups Ativados",
        hint: "Ativa/desativa o spawn de power-ups na arena.",
        checked: arenaSettings.powerupsEnabled !== false,
        onSet: (checked) => saveArena({ ...arenaSettings, powerupsEnabled: checked }),
      }),
    );
    sec.appendChild(grid);

    const actions = document.createElement("div");
    actions.className = "admin-actions";
    actions.append(resetButton("Restaurar Arena Padrão", () => {
      saveArena({ ...DEFAULTS.arenaSettings });
    }));
    sec.appendChild(actions);
  }

  async function saveArena(data) {
    try {
      await apiPut("/api/config", { arenaSettings: data });
      flash("Arena salva");
      render();
    } catch (e) {
      errFlash(`Erro ao salvar arena: ${e.message}`);
    }
  }

  /* ───────── Power-ups ───────── */
  async function renderPowerups(container) {
    const sec = section("Power-ups", "Configure cada power-up individualmente: habilitar/desativar, duração e multiplicador.");
    container.appendChild(sec);

    let powerups;
    try {
      const { config: serverConfig } = await apiGet("/api/config");
      powerups = serverConfig?.arenaSettings?.powerups || DEFAULTS.arenaSettings?.powerups || {};
    } catch (e) {
      powerups = DEFAULTS.arenaSettings?.powerups || {};
      errFlash("Não foi possível carregar power-ups do servidor.");
    }

    const puTypes = [
      { key: "heal", name: "Cura", icon: "❤️" },
      { key: "atkSpeed", name: "Vel. Ataque", icon: "🏹" },
      { key: "movSpeed", name: "Vel. Movimento", icon: "👟" },
      { key: "vamp", name: "Vampirismo", icon: "⚔️" },
      { key: "atkSpeedNerf", name: "Nerf Vel. Ataque", icon: "🏹↓" },
      { key: "movSpeedNerf", name: "Nerf Vel. Mov.", icon: "👟↓" },
    ];

    const grid = document.createElement("div");
    grid.className = "admin-pu-grid";

    for (const pu of puTypes) {
      const cfg = powerups[pu.key] || { enabled: true, multiplier: 1, duration: 30, hpPercent: 0.2, lifesteal: 0.1 };

      const card = document.createElement("div");
      card.className = "admin-pu-card";
      card.innerHTML = `
        <div class="pu-header">
          <span class="pu-icon">${pu.icon}</span>
          <div class="pu-info">
            <div class="pu-name">${pu.name}</div>
            <div class="pu-key">${pu.key}</div>
          </div>
          <label class="admin-toggle" style="margin:0">
            <input type="checkbox" ${cfg.enabled !== false ? "checked" : ""}>
            <span>Ativo</span>
          </label>
        </div>
        <div class="pu-fields">
          ${pu.key === "heal" ? `
            <div class="admin-field">
              <span class="admin-field-label">Cura (% vida máx.)</span>
              <div class="admin-input-row"><input type="number" class="admin-input" step="0.05" min="0.05" max="1" placeholder="0.2" value="${cfg.hpPercent ?? 0.2}"></div>
            </div>
          ` : `
            <div class="admin-field">
              <span class="admin-field-label">Multiplicador</span>
              <div class="admin-input-row"><input type="number" class="admin-input" step="0.05" min="0.1" max="5" placeholder="1" value="${cfg.multiplier ?? 1}"></div>
            </div>
          `}
          <div class="admin-field">
            <span class="admin-field-label">Duração (s)</span>
            <div class="admin-input-row"><input type="number" class="admin-input" step="1" min="1" max="60" placeholder="30" value="${cfg.duration ?? 30}"></div>
          </div>
        </div>
      `;

      const toggleInput = card.querySelector('input[type="checkbox"]');
      toggleInput.addEventListener("change", () => {
        const next = { ...powerups, [pu.key]: { ...cfg, enabled: toggleInput.checked } };
        savePowerups({ ...{ arenaSettings: { ...arenaSettings, powerups: next } } });
      });

      const inputs = card.querySelectorAll("input[type='number']");
      inputs.forEach((inp) => {
        inp.addEventListener("change", () => {
          const nextCfg = { ...cfg };
          if (inp.placeholder.includes("Cura")) nextCfg.hpPercent = Number(inp.value) || 0;
          else if (inp.placeholder.includes("Duração")) nextCfg.duration = Number(inp.value) || 30;
          else nextCfg.multiplier = Number(inp.value) || 1;
          const next = { ...powerups, [pu.key]: { ...cfg, ...nextCfg, enabled: toggleInput.checked } };
          savePowerups({ ...{ arenaSettings: { ...arenaSettings, powerups: next } } });
        });
      });

      grid.appendChild(card);
    }
    sec.appendChild(grid);

    const actions = document.createElement("div");
    actions.className = "admin-actions";
    actions.append(resetButton("Restaurar Power-ups Padrão", () => {
      savePowerups({ ...{ arenaSettings: { ...arenaSettings, powerups: { ...DEFAULTS.arenaSettings.powerups } } } });
    }));
    sec.appendChild(actions);
  }

  async function savePowerups(configData) {
    try {
      await apiPut("/api/config", configData);
      flash("Power-ups salvos");
      render();
    } catch (e) {
      errFlash(`Erro ao salvar power-ups: ${e.message}`);
    }
  }

  /* ───────── Usuários ───────── */
  async function renderUsers(container) {
    const sec = section("Usuários Cadastrados", "Lista de contas no servidor. Apenas administradores podem ver esta aba.");
    container.appendChild(sec);

    let users;
    try {
      users = (await apiGet("/api/users")).users;
    } catch (e) {
      errFlash(`Erro ao carregar usuários: ${e.message}`);
      users = [];
    }

    const grid = document.createElement("div");
    grid.className = "admin-user-grid";

    for (const u of users) {
      const card = document.createElement("div");
      card.className = "admin-user-card";
      card.innerHTML = `
        <div class="user-avatar">${u.name.charAt(0).toUpperCase()}</div>
        <div class="user-info">
          <div class="user-name">${escapeHtml(u.name)}</div>
          <div class="user-meta">${u.is_admin ? "Administrador" : "Jogador"} · ID ${u.id}</div>
        </div>
        <span class="user-badge ${u.is_admin ? "admin" : "player"}">${u.is_admin ? "ADMIN" : "USER"}</span>
      `;
      grid.appendChild(card);
    }
    sec.appendChild(grid);

    const stats = document.createElement("div");
    stats.className = "admin-stats-summary";
    stats.innerHTML = `
      <div class="stat-item"><span class="stat-label">Total</span><span class="stat-value">${users.length}</span></div>
      <div class="stat-item"><span class="stat-label">Administradores</span><span class="stat-value">${users.filter(u => u.is_admin).length}</span></div>
      <div class="stat-item"><span class="stat-label">Jogadores</span><span class="stat-value">${users.filter(u => !u.is_admin).length}</span></div>
    `;
    sec.appendChild(stats);
  }

  /* ───────── Treinos ───────── */
  async function renderDrills(container) {
    const sec = section("Treinos", "Edite parâmetros de cada treino: duração, número de inimigos, vida, velocidade, etc.");
    container.appendChild(sec);

    let trainings;
    try {
      trainings = (await apiGet("/api/trainings")).trainings;
    } catch (e) {
      trainings = app.drills?.map(d => ({ key: d.id, name: d.name, category: d.category, levels: d.levels })) || [];
      errFlash("Não foi possível carregar treinos do servidor. Usando dados locais.");
    }

    if (!view.drill && trainings[0]) view.drill = trainings[0].key;

    const toolbar = document.createElement("div");
    toolbar.className = "admin-toolbar";
    const select = document.createElement("select");
    select.className = "admin-select";
    for (const t of trainings) {
      const option = document.createElement("option");
      option.value = t.key;
      option.textContent = `${t.name} (${t.category})`;
      select.appendChild(option);
    }
    select.value = view.drill;
    select.addEventListener("change", () => { view.drill = select.value; render(); });
    toolbar.append(select);
    sec.appendChild(toolbar);

    const drill = trainings.find(t => t.key === view.drill) || trainings[0];
    if (!drill) {
      const empty = section("Treinos", "Nenhum treino disponível.");
      container.appendChild(empty);
      return;
    }

    const first = drill.levels?.[0] || {};
    const grid = fieldGrid(
      numeric({
        label: "Duração (s)", min: 10, max: 600, step: 5,
        value: first.duration, placeholder: first.duration,
        onSet: (v) => saveDrill(view.drill, { ...first, duration: v }),
      }),
      numeric({
        label: "Nº de Inimigos", min: 1, max: 20, step: 1,
        value: first.enemyCount, placeholder: first.enemyCount,
        onSet: (v) => saveDrill(view.drill, { ...first, enemyCount: v }),
      }),
      numeric({
        label: "Vida do Player ×", min: 0.1, max: 10, step: 0.1,
        value: first.playerHpScale, placeholder: 1,
        onSet: (v) => saveDrill(view.drill, { ...first, playerHpScale: v }),
      }),
      numeric({
        label: "Vida do Dummy ×", min: 0.1, max: 10, step: 0.1,
        value: first.enemyHpScale, placeholder: 1,
        onSet: (v) => saveDrill(view.drill, { ...first, enemyHpScale: v }),
      }),
      toggle({
        label: "Inimigo se Move",
        checked: first.enemyMove !== false,
        onSet: (checked) => saveDrill(view.drill, { ...first, enemyMove: checked }),
      }),
    );
    sec.appendChild(grid);

    const actions = document.createElement("div");
    actions.className = "admin-actions";
    actions.append(resetButton("Restaurar Treino Padrão", () => {
      saveDrill(view.drill, { ...DEFAULTS.drill || first });
    }));
    sec.appendChild(actions);
  }

  async function saveDrill(key, data) {
    try {
      await apiPut(`/api/trainings/${encodeURIComponent(key)}`, data);
      flash("Treino salvo");
      render();
    } catch (e) {
      errFlash(`Erro ao salvar treino: ${e.message}`);
    }
  }

  /* ───────── Config Global ───────── */
  async function renderConfig(container) {
    const sec = section("Configuração Global", "Edite chaves de configuração do servidor. Cada chave é um par chave-valor JSON.");
    container.appendChild(sec);

    let configData;
    try {
      const { config: cfg } = await apiGet("/api/config");
      configData = cfg || {};
    } catch (e) {
      configData = {};
      errFlash("Não foi possível carregar config do servidor.");
    }

    const keys = Object.keys(configData).sort();
    const grid = document.createElement("div");
    grid.className = "admin-config-grid";

    for (const key of keys) {
      const row = document.createElement("div");
      row.className = "admin-config-row";
      row.innerHTML = `
        <div class="cfg-key">${escapeHtml(key)}</div>
        <div class="cfg-value-wrap">
          <input type="text" class="admin-input cfg-value" value="${escapeHtml(typeof configData[key] === "object" ? JSON.stringify(configData[key]) : String(configData[key]))}" />
        </div>
        <button class="btn btn-ghost btn-sm" type="button" title="Excluir chave">🗑️</button>
      `;
      const btn = row.querySelector("button");
      btn.addEventListener("click", () => {
        delete configData[key];
        saveConfig(configData);
      });
      const input = row.querySelector(".cfg-value");
      input.addEventListener("change", () => {
        try {
          configData[key] = JSON.parse(input.value);
        } catch {
          configData[key] = input.value;
        }
        saveConfig(configData);
      });
      grid.appendChild(row);
    }
    sec.appendChild(grid);

    const addRow = document.createElement("div");
    addRow.className = "admin-config-row add-row";
    addRow.innerHTML = `
      <div class="cfg-key"><input type="text" class="admin-input" placeholder="nova chave" id="new-cfg-key" /></div>
      <div class="cfg-value-wrap"><input type="text" class="admin-input cfg-value" placeholder="valor" id="new-cfg-val" /></div>
      <button class="btn btn-primary btn-sm" type="button" id="new-cfg-add">+</button>
    `;
    addRow.querySelector("#new-cfg-add").addEventListener("click", () => {
      const k = addRow.querySelector("#new-cfg-key").value.trim();
      const v = addRow.querySelector("#new-cfg-val").value.trim();
      if (!k) return;
      try { configData[k] = JSON.parse(v); } catch { configData[k] = v; }
      saveConfig(configData);
      addRow.querySelector("#new-cfg-key").value = "";
      addRow.querySelector("#new-cfg-val").value = "";
    });
    sec.appendChild(addRow);
  }

  async function saveConfig(data) {
    try {
      await apiPut("/api/config", data);
      flash("Config salva");
      render();
    } catch (e) {
      errFlash(`Erro ao salvar config: ${e.message}`);
    }
  }

  /* ───────── Visão Geral ───────── */
  async function renderOverview(container) {
    const sec = section("Visão Geral do Servidor", "Estatísticas de usuários, sessões e health do game-server.");
    container.appendChild(sec);

    const grid = document.createElement("div");
    grid.className = "admin-metric-grid";

    const cards = [
      { label: "Usuários Totais", key: "total", icon: "👥", color: "#4ea1ff" },
      { label: "Jogadores", key: "players", icon: "🎮", color: "#46d39a" },
      { label: "Administradores", key: "admins", icon: "🛡️", color: "#ffb454" },
      { label: "Online (15 min)", key: "online", icon: "🟢", color: "#22c55e" },
      { label: "Sessões (histórico)", key: "sessions", icon: "🕒", color: "#a855f7" },
    ];

    for (const c of cards) {
      const card = document.createElement("div");
      card.className = "admin-metric-card";
      card.innerHTML = `
        <div class="metric-icon" style="background:${c.color};color:#fff">${c.icon}</div>
        <div class="metric-body">
          <div class="metric-label">${c.label}</div>
          <div class="metric-value" id="metric-${c.key}">-</div>
        </div>
      `;
      grid.appendChild(card);
    }
    sec.appendChild(grid);

    const sessionsSec = section("Sessões Recentes", "Últimas partidas registradas no servidor.");
    const tableWrap = document.createElement("div");
    tableWrap.className = "admin-table-wrap";
    const table = document.createElement("table");
    table.className = "admin-table";
    table.innerHTML = `
      <thead><tr><th>Usuário</th><th>Treino</th><th>Nível</th><th>Pontuação</th><th>Data</th></tr></thead>
      <tbody id="admin-sessions-body"></tbody>
    `;
    tableWrap.appendChild(table);
    sessionsSec.appendChild(tableWrap);
    container.appendChild(sessionsSec);

    try {
      const stats = await apiGet("/api/users/stats");
      for (const c of cards) {
        const el = document.getElementById(`metric-${c.key}`);
        if (el) el.textContent = String(stats[c.key] ?? "-");
      }
    } catch (e) {
      console.warn("overview stats error", e);
      for (const c of cards) {
        const el = document.getElementById(`metric-${c.key}`);
        if (el) el.textContent = "—";
      }
    }

    try {
      const { sessions } = await apiGet("/api/sessions");
      const body = table.querySelector("tbody");
      body.innerHTML = "";
      for (const s of sessions.slice(0, 20)) {
        const tr = document.createElement("tr");
        const date = new Date(s.ts).toLocaleString("pt-BR");
        tr.innerHTML = `
          <td>${escapeHtml(s.userName)}</td>
          <td>${escapeHtml(s.trainingKey || "-")}</td>
          <td>${s.level ?? "-"}</td>
          <td>${s.score ?? "-"}</td>
          <td>${date}</td>
        `;
        body.appendChild(tr);
      }
    } catch (e) {
      console.warn("overview sessions error", e);
    }
  }

  render();
  return { render };
}

