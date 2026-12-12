/**
 * Local progression. Everything lives in localStorage so the trainer works
 * fully offline and the browser keeps the history between sessions.
 */
const KEY = "kitingVersus-web.v1";

const EMPTY = {
  version: 1,
  champion: "Ezreal",
  owner: null,
  drills: {},
  history: {},
  totals: { sessions: 0, bestScore: 0, totalTime: 0 },
};

function read() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return structuredClone(EMPTY);
    const parsed = JSON.parse(raw);
    return { ...structuredClone(EMPTY), ...parsed };
  } catch {
    return structuredClone(EMPTY);
  }
}

function write(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* storage disabled - progression simply will not persist */
  }
}

export const store = {
  state: read(),

  champion() {
    return this.state.champion || "Ezreal";
  },

  setChampion(alias) {
    this.state.champion = alias;
    write(this.state);
  },

  drill(drillId) {
    if (!this.state.drills[drillId]) {
      this.state.drills[drillId] = { levels: {}, unlocked: 1 };
    }
    return this.state.drills[drillId];
  },

  /** Highest level index the player may attempt. */
  unlockedLevel(drillId) {
    return this.drill(drillId).unlocked || 1;
  },

  levelRecord(drillId, level) {
    return this.drill(drillId).levels[level] || null;
  },

  isLevelDone(drillId, level) {
    return Boolean(this.levelRecord(drillId, level));
  },

  /**
   * Store a run. Returns { isBest, unlockedNext } so the UI can celebrate.
   * Persiste no game-server quando logado (fonte da verdade); localStorage é
   * apenas cache offline.
   */
  recordResult(drillId, level, score, stats, unlockScore) {
    const entry = this.drill(drillId);
    const record = entry.levels[level] || { best: 0, attempts: 0 };
    const isBest = score > record.best;
    record.attempts += 1;
    record.lastScore = score;
    record.lastStats = stats;
    if (isBest) record.best = score;
    entry.levels[level] = record;

    const history = this.state.history[drillId] || [];
    history.push({ ts: Date.now(), level, score });
    if (history.length > 60) history.shift();
    this.state.history[drillId] = history;

    this.state.totals.sessions += 1;
    this.state.totals.bestScore = Math.max(this.state.totals.bestScore, score);
    this.state.totals.totalTime += stats.duration || 0;

    let unlockedNext = false;
    if (score >= unlockScore && (entry.unlocked || 1) === level) {
      entry.unlocked = level + 1;
      unlockedNext = true;
    }
    write(this.state);
    // Fire-and-forget para o servidor (não bloqueia o resultado).
    // O servidor é a fonte da verdade: o `best` devolvido por ele prevalece.
    import("./api.js").then(({ getToken, api }) => {
      if (!getToken()) return;
      api.recordProgress(drillId, level, score, stats).then((r) => {
        const best = Number(r?.best);
        if (!Number.isFinite(best)) return;
        const current = this.drill(drillId).levels[level];
        if (current && best > (current.best || 0)) {
          current.best = best;
          write(this.state);
        }
      }).catch(() => {});
    }).catch(() => {});
    return { isBest, unlockedNext };
  },

  /** O navegador tem algum recorde/progresso local (não apenas o campeão)? */
  hasLocalProgress() {
    return Object.values(this.state.drills || {}).some((entry) =>
      Object.values(entry.levels || {}).some((record) =>
        Number(record?.best) > 0 || Number(record?.attempts) > 0
      )
    );
  },

  /** Converte o cache local no mesmo formato de /api/progress (para importar). */
  progressRows() {
    const rows = [];
    for (const [training_key, entry] of Object.entries(this.state.drills || {})) {
      for (const [level, record] of Object.entries(entry.levels || {})) {
        if (!record) continue;
        rows.push({
          training_key,
          level: Number(level),
          best: Math.max(0, Math.round(Number(record.best) || 0)),
          attempts: Math.max(1, Math.round(Number(record.attempts) || 1)),
          last_score: Math.max(0, Math.round(Number(record.lastScore ?? record.best) || 0)),
          last_stats: record.lastStats && typeof record.lastStats === "object" ? record.lastStats : {},
        });
      }
    }
    return rows;
  },

  mergeRows(rows) {
    for (const row of rows || []) {
      const entry = this.drill(row.training_key);
      const record = entry.levels[row.level] || { best: 0, attempts: 0 };
      record.best = Math.max(record.best || 0, row.best || 0);
      record.attempts = Math.max(record.attempts || 0, row.attempts || 0);
      if (row.last_score != null) record.lastScore = row.last_score;
      if (row.last_stats) record.lastStats = row.last_stats;
      entry.levels[row.level] = record;
    }
    write(this.state);
  },

  clearProgress() {
    this.state.drills = {};
    this.state.history = {};
    this.state.totals = { sessions: 0, bestScore: 0, totalTime: 0 };
    write(this.state);
  },

  /**
   * Vincula o cache local à conta logada:
   *  - conta sem progresso no servidor + progresso anônimo no navegador
   *    → envia o progresso local para a conta (primeiro login);
   *  - conta com progresso → servidor manda, mesclando recordes;
   *  - troca de conta → descarta o cache da conta anterior para não vazar
   *    progresso entre usuários no mesmo navegador.
   */
  async linkAccount(name) {
    let mod;
    try { mod = await import("./api.js"); } catch { return { synced: false }; }
    if (!mod.getToken()) return { synced: false };

    let rows;
    try {
      rows = await mod.api.progress();
    } catch (error) {
      return { synced: false, error: error.message };
    }

    const owner = this.state.owner || null;
    const sameOwner = !!owner && !!name && owner === name;
    const otherOwner = !!owner && !!name && owner !== name;
    let imported = 0;
    let replaced = false;

    if (!rows.length) {
      if (otherOwner) {
        // Cache pertence a outra conta e a conta atual está vazia.
        this.clearProgress();
        replaced = true;
      } else if (this.hasLocalProgress()) {
        // Progresso anônimo do navegador → primeira conta que logar recebe.
        try {
          const result = await mod.api.importProgress(this.progressRows());
          imported = Number(result?.imported) || 0;
        } catch (error) {
          return { synced: false, error: error.message };
        }
      }
    } else if (otherOwner) {
      // Conta diferente: o servidor é a fonte da verdade; não mistura cache.
      this.clearProgress();
      this.mergeRows(rows);
      replaced = true;
    } else {
      this.mergeRows(rows);
    }

    this.state.owner = name || owner;
    write(this.state);
    return { synced: true, imported, replaced, levels: rows.length, owner: this.state.owner };
  },

  /**
   * Mescla o progresso do servidor no cache local. Chamado no boot quando
   * existe token: o servidor é a fonte da verdade para `best`/tentativas,
   * então jogar em outro navegador não perde progresso. Offline continua
   * funcionando só com o localStorage.
   */
  async syncFromServer() {
    let mod;
    try { mod = await import("./api.js"); } catch { return { synced: false }; }
    if (!mod.getToken()) return { synced: false };
    try {
      const rows = await mod.api.progress();
      this.mergeRows(rows);
      return { synced: true, levels: rows.length };
    } catch (error) {
      return { synced: false, error: error.message };
    }
  },

  /**
   * Recalcula níveis liberados a partir dos melhores scores locais/servidor.
   * Necessário depois de `syncFromServer()` (progresso de outro dispositivo).
   */
  reconcileUnlocks(drills) {
    let changed = false;
    for (const drill of drills || []) {
      if (!drill?.id || !Array.isArray(drill.levels)) continue;
      const entry = this.drill(drill.id);
      const threshold = Number(drill.unlockScore ?? Infinity);
      let unlocked = entry.unlocked || 1;
      for (const level of drill.levels) {
        const best = entry.levels[level.index]?.best ?? 0;
        if (best >= threshold && level.index + 1 > unlocked) unlocked = level.index + 1;
      }
      if (unlocked > (entry.unlocked || 1)) {
        entry.unlocked = unlocked;
        changed = true;
      }
    }
    if (changed) write(this.state);
    return changed;
  },

  history(drillId) {
    return this.state.history[drillId] || [];
  },

  totals() {
    return this.state.totals;
  },

  /** Aggregate numbers for the statistics screen. */
  summary() {
    const rows = [];
    let best = 0;
    let attempts = 0;
    for (const [drillId, data] of Object.entries(this.state.drills)) {
      for (const [level, record] of Object.entries(data.levels || {})) {
        rows.push({ drillId, level: Number(level), ...record });
        best = Math.max(best, record.best || 0);
        attempts += record.attempts || 0;
      }
    }
    rows.sort((a, b) => b.best - a.best);
    return { rows, best, attempts, sessions: this.state.totals.sessions };
  },

  reset() {
    const owner = this.state.owner || null;
    this.state = structuredClone(EMPTY);
    this.state.owner = owner;
    write(this.state);
    // Servidor também é autoridade do progresso: apaga lá quando logado,
    // senão o próximo sync restauraria o que o usuário quis apagar.
    import("./api.js").then(({ getToken, api }) => {
      if (getToken()) api.resetProgress().catch(() => {});
    }).catch(() => {});
  },
};
