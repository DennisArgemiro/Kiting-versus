/**
 * ChampionFactory - Cria instâncias de campeões a partir de dados (.js legacy ou Engine JSON).
 * O jogo não gera nada proceduralmente - apenas consome os dados e reproduz.
 * Suporta ambos formatos:
 * - Legacy (.js): model: { archetype, palette... }, animations: { idle: { keys: {...} } }
 * - Engine (.json): model: { root, partNames, bounds }, animations: { idle: { duration, loop, keys: {...} } }
 */

import * as THREE from "../../vendor/three.module.js";
import { Champion } from "./unit.js";
import { buildChampionModel, animateModel } from "./model-builder.js";
import { buildModelFromData, AnimationController } from "./champion-data.js";
import { resolveAttackPeriod, resolveAttackCast } from "./attack-timing.js";
import { config } from "../config.js";

/**
 * Cache de modelos construídos para reutilização.
 * @type {Map<string, { root: THREE.Group, parts: Object, controller: AnimationController, source: "engine"|"procedural" }>}
 */
const modelCache = new Map();

/**
 * Detecta se o campeão está no formato Engine (exportado) ou Legacy (.js atual).
 */
function isEngineFormat(championData) {
  // O modelo completo da Engine viaja em `modelData` (root serializado,
  // arma junto) — o editor exporta assim. `model.root` é só o fallback legacy.
  return !!(championData.modelData?.root || (championData.model?.root && championData.model?.partNames));
}

/**
 * Cria um campeão completo a partir de dados (legacy ou Engine).
 * @param {Object} championData - Dados do campeão (formato .js ou Engine)
 * @param {Object} overrides - Overrides de runtime (team, position, hp scales, etc)
 * @returns {Champion} Instância pronta para uso com modelView anexado
 */
export function createChampion(championData, overrides = {}) {
  const alias = championData.alias || championData.name || "Unknown";
  
  // Construir ou recuperar modelo do cache
  let modelEntry = modelCache.get(alias);
  const isEngine = isEngineFormat(championData);
  
  if (!modelEntry) {
    if (isEngine) {
      // Formato Engine: modelo COMPLETO serializado (arma junto, sem rebuild).
      const { root, parts } = buildModelFromData(championData.modelData || championData.model);
      const controller = new AnimationController({ root, parts }, championData.animations || {});
      modelEntry = { root, parts, controller, source: "engine" };
    } else {
      // Legacy sem modelData: buildChampionModel (procedural + animations legadas)
      const model = buildChampionModel(championData);
      modelEntry = {
        root: model.root,
        parts: model.parts,
        controller: model.controller,
        source: model.source || "procedural",
        legacyAnimations: model.animations
      };
    }
    modelCache.set(alias, modelEntry);
  }

  // Clonar o modelo para esta instância (deep clone da hierarquia)
  const modelRoot = modelEntry.root.clone(true);
  const parts = {};
  
  // Re-mapear partes no clone
  const partNames = ["body", "torso", "head", "armL", "armR", "legL", "legR", "weapon"];
  function findParts(obj) {
    if (!obj) return;
    if (partNames.includes(obj.name)) {
      parts[obj.name] = obj;
    }
    if (obj.children) {
      for (const child of obj.children) findParts(child);
    }
  }
  findParts(modelRoot);
  
  // Arma: manter filha da mão direita CONVERTENDO absoluto→local
  // (ver buildModelFromData — Engine: absoluto no root; jogo: local no armR).
  if (parts.weapon && parts.armR) {
    if (parts.weapon.parent && parts.weapon.parent !== parts.armR) {
      const weaponWorld = new THREE.Vector3();
      parts.weapon.getWorldPosition(weaponWorld);
      const armWorld = new THREE.Vector3();
      parts.armR.getWorldPosition(armWorld);
      parts.weapon.parent.remove(parts.weapon);
      parts.armR.add(parts.weapon);
      const local = weaponWorld.sub(armWorld);
      parts.weapon.position.set(local.x, local.y, local.z);
    }
  }
  if (!parts.body && parts.torso) parts.body = parts.torso;
  if (!parts.body) parts.body = modelRoot;

  // Criar controller independente para esta instância
  const animations = isEngine ? (championData.animations || {}) : (modelEntry.legacyAnimations || {});
  const controller = new AnimationController({ root: modelRoot, parts }, animations);

  // Calcular stats finais com overrides
  const stats = championData.stats || {};
  const combat = config.combat();
  const mult = overrides.multipliers || {};

  // attackPeriod deriva de attackSpeed (o valor editado no /admin do servidor)
  // quando o registro não trouxer período; o windup nunca excede o intervalo
  // entre ataques, senão a velocidade (e o buff do power-up) ficariam presos.
  const basePeriod = overrides.attackPeriod ?? resolveAttackPeriod(stats);
  const attackPeriod = basePeriod * (mult.attackSpeed || 1) / (overrides.attackSpeedScale || 1);
  const attackCast = Math.min(
    (overrides.attackCast ?? resolveAttackCast(stats, basePeriod)) * (mult.attackCastTime || 1),
    attackPeriod,
  );

  const champion = new Champion(championData, {
    team: overrides.team || "player",
    x: overrides.x || 0,
    y: overrides.y || 0,
    hp: (overrides.hp ?? stats.health ?? 600) * (mult.health || 1) * (overrides.hpScale || 1) * (overrides.isPlayer ? combat.playerHpScale : 1),
    radius: isEngine ? (championData.model?.bounds?.radius ?? 65) : (championData.model?.radius ?? 65),
    moveSpeed: (overrides.moveSpeed ?? stats.movementSpeed ?? 325) * (mult.movementSpeed || 1),
    attackRange: (overrides.attackRange ?? stats.attackRange ?? 550) * (mult.attackRange || 1),
    attackPeriod,
    attackCast,
    attackDamage: (overrides.attackDamage ?? stats.attackDamage ?? 60) * (mult.attackDamage || 1),
    projectileSpeed: (overrides.projectileSpeed ?? stats.projectileSpeed ?? 2000) * (mult.projectileSpeed || 1),
    isMelee: overrides.isMelee ?? stats.isMelee ?? false,
    armor: (overrides.armor ?? stats.armor ?? 30) * (mult.armor || 1),
    hitRadius: overrides.hitRadius ?? (isEngine ? (championData.model?.bounds?.radius ?? 65) : (championData.model?.radius ?? 65)),
  });

  // Anexar dados do modelo e controller
  champion.modelView = { root: modelRoot, parts, controller };
  champion.modelData = isEngine ? championData.model : null;
  champion.animations = animations;
  champion.alias = alias;
  champion.icon = championData.icon;

  // Guardar stats base para referência
  champion.baseStats = { ...stats };

  return champion;
}

/**
 * Cria múltiplos campeões do mesmo tipo (para inimigos, etc).
 * Reutiliza o modelo do cache, clona apenas a hierarquia.
 * @param {Object} championData 
 * @param {Object[]} overridesList - Array de overrides por instância
 * @returns {Champion[]}
 */
export function createChampionBatch(championData, overridesList) {
  return overridesList.map(overrides => createChampion(championData, overrides));
}

/**
 * Pré-carrega um campeão no cache (útil na tela de loading).
 * @param {Object} championData 
 */
export function preloadChampion(championData) {
  const alias = championData.alias || championData.name;
  if (!modelCache.has(alias)) {
    const isEngine = isEngineFormat(championData);
    if (isEngine) {
      const { root, parts } = buildModelFromData(championData.modelData || championData.model);
      const controller = new AnimationController({ root, parts }, championData.animations || {});
      modelCache.set(alias, { root, parts, controller, source: "engine" });
    } else {
      const model = buildChampionModel(championData);
      modelCache.set(alias, {
        root: model.root,
        parts: model.parts,
        controller: model.controller,
        source: model.source || "procedural",
        legacyAnimations: model.animations
      });
    }
  }
}

/**
 * Pré-carrega múltiplos campeões.
 * @param {Object[]} championsData 
 */
export function preloadChampions(championsData) {
  for (const data of championsData) {
    preloadChampion(data);
  }
}

/**
 * Limpa o cache de modelos.
 * @param {string} [alias] - Se fornecido, limpa só esse. Senão limpa tudo.
 */
export function clearModelCache(alias = null) {
  if (alias) {
    modelCache.delete(alias);
  } else {
    modelCache.clear();
  }
}

/**
 * Migra dados legados (.js) para o formato Engine.
 * Hoje é identidade — `createChampion` já aceita o formato legado
 * (procedural + keyframes inline). Mantida para compatibilidade com
 * `factory.js` e `champions/index.js`.
 */
export async function migrateLegacyData(championData) {
  return championData;
}

/**
 * Retorna info do cache para debug.
 */
export function getCacheInfo() {
  const info = {};
  for (const [alias, entry] of modelCache) {
    info[alias] = entry.source;
  }
  return info;
}

export { modelCache };