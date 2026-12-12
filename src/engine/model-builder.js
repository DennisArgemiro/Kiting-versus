/**
 * ChampionModelBuilder - Construtor unificado de modelos 3D de campeões.
 * 
 * PRIORIDADE 1: Dados exportados da Champion Engine (modelData + animations)
 * PRIORIDADE 2: Geração procedural (fallback/legacy)
 * 
 * O jogo apenas REPRODUZ animações - não gera nada proceduralmente
 * a menos que não haja dados exportados.
 */

import * as THREE from "../../vendor/three.module.js";
import { buildModelFromData, AnimationController, playAnimation } from "./champion-data.js";

const HEIGHT = 180;
const DEFAULT_PALETTE = ["#5b6b80", "#93a3b8", "#2a3340"];

/**
 * Configuração de modelo procedural (legacy/fallback).
 */
export class ModelConfig {
  constructor({
    archetype = "staff",
    palette = DEFAULT_PALETTE.slice(),
    height = 180,
    radius = 65,
    showWeapon = true,
    showHead = true,
    showArms = true,
    showLegs = true,
    bodyScale = 1,
    icon = "./assets/champions/Unknown.png",
    customGeometry = null,
    partsTransform = null,
  } = {}) {
    this.archetype = archetype;
    this.palette = palette;
    this.height = height;
    this.radius = radius;
    this.showWeapon = showWeapon;
    this.showHead = showHead;
    this.showArms = showArms;
    this.showLegs = showLegs;
    this.bodyScale = bodyScale;
    this.icon = icon;
    this.customGeometry = customGeometry;
    this.partsTransform = partsTransform;
  }

  static dummy() {
    return new ModelConfig({
      archetype: "none",
      palette: ["#8a94a6", "#6b7a8c", "#4a5568"],
      height: 170,
      radius: 60,
      showWeapon: false,
      showHead: true,
      showArms: true,
      showLegs: true,
      bodyScale: 1,
      icon: "./assets/champions/Dummy.png",
    });
  }
}

function material(hex, opts = {}) {
  return new THREE.MeshLambertMaterial({
    color: new THREE.Color(hex),
    flatShading: true,
    ...opts,
  });
}

function shade(hex, amount) {
  const color = new THREE.Color(hex);
  color.lerp(new THREE.Color(0xffffff), amount);
  return `#${color.getHexString()}`;
}

/**
 * Constrói modelo a partir de dados EXPORTADOS da Champion Engine.
 * @param {Object} champion - Dados do campeão com champion.modelData e champion.animations
 * @returns {{ root: THREE.Group, parts: Object, controller: AnimationController, source: "engine" }}
 */
function buildFromEngineData(champion) {
  // É o modelo COMPLETO da Engine (root serializado, arma junto) ou nada.
  // Sem parênteses, `a || b ? c : null` vira `(a || b) ? c : null` e ignorava modelData.
  const modelData = champion.modelData || (champion.model?.root ? champion.model : null);
  const animations = champion.animations || {};
  
  if (!modelData || !modelData.root) {
    return null;
  }

  const { root, parts } = buildModelFromData(modelData);
  const controller = new AnimationController({ root, parts }, animations);
  
  return {
    root,
    parts,
    controller,
    animations,
    source: "engine",
    config: { height: modelData.bounds?.height || 180, radius: modelData.bounds?.radius || 65 },
  };
}

/**
 * Constrói modelo PROCEDURALMENTE (fallback/legacy).
 * @param {Object} champion - Dados do campeão com champion.model (archetype, palette, etc)
 * @returns {{ root: THREE.Group, parts: Object, controller: AnimationController, source: "procedural" }}
 */
export function buildChampionModel(champion) {
  // PRIORIDADE 1: Tentar dados da Engine
  const engineModel = buildFromEngineData(champion);
  if (engineModel) {
    return engineModel;
  }

  // PRIORIDADE 2: Fallback procedural
  return buildProceduralModel(champion);
}

/**
 * Geração procedural original (mantida para compatibilidade).
 */
function buildProceduralModel(champion) {
  const alias = champion.alias || champion.name || "?";
  const rawModel = champion.model || {};
  const config = new ModelConfig(rawModel);

  const [primary, secondary, accent] = config.palette;
  const archetype = config.archetype;

  const heightScale = config.height > 0 ? config.height / HEIGHT : 1;

  const root = new THREE.Group();
  root.scale.setScalar(heightScale * config.bodyScale);

  const skin = material("#e8c39a");
  const cloth = material(primary);
  const trim = material(secondary);
  const dark = material(shade(accent, 0.22));
  const metal = material("#c9d2dd");

  const parts = {};

  // ── body (grupo pai do tronco e das pernas, y=0 no chão — como na
  // hierarquia do GitHub live: body → { torso, legL, legR }. É o que ancora
  // o bob/death sem afundar as pernas: pernas FILHAS do body em y=78,
  // IRMÃS do torso — nunca filhas do torso em -66 (isso enterrava as botas
  // 60 unidades abaixo do chão). ────────────────────────────
  const body = new THREE.Group();
  body.position.set(0, 0, 0);
  body.name = "body";
  root.add(body);
  parts.body = body;

  // ── torso (filho do body) ─────────────────────────────────
  const torso = new THREE.Group();
  torso.position.set(0, config.height * (78 / HEIGHT), 0);
  torso.name = "torso";
  const hips = new THREE.Mesh(new THREE.BoxGeometry(40, 22, 26), dark);
  hips.position.y = 4;
  const chest = new THREE.Mesh(new THREE.BoxGeometry(46, 50, 28), cloth);
  chest.position.y = 38;
  const shoulder = new THREE.Mesh(new THREE.BoxGeometry(58, 11, 26), trim);
  shoulder.position.y = 60;
  const belt = new THREE.Mesh(new THREE.BoxGeometry(42, 10, 28), trim);
  belt.position.y = 16;
  torso.add(hips, chest, shoulder, belt);
  body.add(torso);
  parts.torso = torso;

  // ── pernas (filhas do BODY, irmãs do torso, y=78 absoluto em
  // espaço local 180 — pivot no quadril, bota a ~4 acima do chão) ──
  if (config.showLegs) {
    const legL = new THREE.Group(); legL.name = "legL";
    const legR = new THREE.Group(); legR.name = "legR";
    for (const [group, sign] of [[legL, -1], [legR, 1]]) {
      group.position.set(sign * 15, config.height * (78 / HEIGHT), 0);
      const thigh = new THREE.Mesh(new THREE.BoxGeometry(22, 42, 24), dark);
      thigh.position.y = -21;
      const shin = new THREE.Mesh(new THREE.BoxGeometry(19, 40, 21), dark);
      shin.position.y = -58;
      const boot = new THREE.Mesh(new THREE.BoxGeometry(22, 12, 32), trim);
      boot.position.set(0, -74, 4);
      group.add(thigh, shin, boot);
      body.add(group);
    }
    parts.legL = legL;
    parts.legR = legR;
  }

  // ── cabeça (filha do torso) ────────────────────────────
  if (config.showHead) {
    const head = new THREE.Group();
    head.position.set(0, 63, 0);
    head.name = "head";
    const neck = new THREE.Mesh(new THREE.BoxGeometry(12, 6, 12), skin);
    neck.position.y = 2;
    const skull = new THREE.Mesh(new THREE.BoxGeometry(25, 22, 23), skin);
    skull.position.y = 18;
    const hair = new THREE.Mesh(new THREE.BoxGeometry(27, 8, 25), trim);
    hair.position.y = 27;
    head.add(neck, skull, hair);
    torso.add(head);
    parts.head = head;
  }

  // ── braços (filhos do torso) ───────────────────────────
  if (config.showArms) {
    const armL = new THREE.Group(); armL.name = "armL";
    const armR = new THREE.Group(); armR.name = "armR";
    for (const [group, sign] of [[armL, -1], [armR, 1]]) {
      group.position.set(sign * 29, 57, 0);
      const upper = new THREE.Mesh(new THREE.BoxGeometry(14, 32, 16), cloth);
      upper.position.y = -16;
      const fore = new THREE.Mesh(new THREE.BoxGeometry(12, 30, 14), skin);
      fore.position.y = -44;
      group.add(upper, fore);
      torso.add(group);
    }
    parts.armL = armL;
    parts.armR = armR;

    // ── arma (filha do armR; posição/rotação já definidas por arquétipo
    // em buildWeapon — sobreescrever aqui deslocava a arma, ex: gun -46→-29) ──
    if (config.showWeapon && archetype !== "none") {
      const weapon = buildWeapon(archetype, cloth, trim, dark, metal);
      weapon.name = "weapon";
      armR.add(weapon);
      parts.weapon = weapon;
    }
  }

  root.traverse((node) => {
    if (node.isMesh) {
      node.castShadow = true;
      node.receiveShadow = false;
    }
  });

  // partsTransform da Engine: aplica rotação/escala/visibilidade como
  // AJUSTE sobre a pose procedural. Posição NÃO é aplicada: a Engine usa
  // hierarquia plana (absoluto no root) e o jogo usa hierarquia aninhada
  // (relativo ao pai) — copiar a posição absoluta desloca pernas/braços.
  // A rotação da arma do arquétipo (ex: gun = -PI/2) é preservada.
  if (config.partsTransform && typeof config.partsTransform === "object") {
    for (const [partName, t] of Object.entries(config.partsTransform)) {
      const mesh = parts[partName === "root" ? "body" : partName];
      if (!mesh || !t) continue;
      if (t.rotation && Array.isArray(t.rotation) && t.rotation.length === 3) {
        mesh.rotation.x += t.rotation[0];
        mesh.rotation.y += t.rotation[1];
        mesh.rotation.z += t.rotation[2];
      }
      if (t.scale && Array.isArray(t.scale) && t.scale.length === 3) {
        mesh.scale.set(t.scale[0], t.scale[1], t.scale[2]);
      }
      if (typeof t.visible === "boolean") mesh.visible = t.visible;
    }
  }

  // Criar controller com animações do campeão (se houver) ou vazio
  const animations = champion.animations || {};
  const controller = new AnimationController({ root, parts }, animations);

  return {
    root,
    parts,
    controller,
    animations,
    archetype,
    phase: Math.random() * Math.PI * 2,
    config,
    source: "procedural",
  };
}

/**
 * Constrói a arma conforme o archetype (procedural).
 */
function buildWeapon(archetype, cloth, trim, dark, metal) {
  const weapon = new THREE.Group();
  weapon.position.set(0, -50, 0);

  // Cada arquétipo constrói SÓ sua arma. O canhão/punho padrão era adicionado
  // para TODOS (e ficava atravessado no cajado/arco) — era a "arma antiga por cima".
  switch (archetype) {
    case "gun": {
      const barrel = new THREE.Mesh(new THREE.BoxGeometry(9, 9, 58), metal);
      const grip = new THREE.Mesh(new THREE.BoxGeometry(10, 16, 12), dark);
      grip.position.set(0, -10, -8);
      weapon.add(barrel, grip);
      weapon.position.set(0, -46, 4);
      weapon.rotation.x = -Math.PI / 2;
      break;
    }
    case "bow": {
      weapon.position.set(0, -42, 10);
      weapon.rotation.set(Math.PI / 2, 0, 0);
      const bow = new THREE.Mesh(new THREE.TorusGeometry(26, 3.5, 6, 16, Math.PI), trim);
      bow.rotation.z = Math.PI / 2;
      weapon.add(bow);
      break;
    }
    case "staff": {
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(4, 5, 120, 12), dark);
      shaft.position.y = 10;
      const orbMat = new THREE.MeshLambertMaterial({ color: new THREE.Color("#" + trim.color.getHexString()), emissive: new THREE.Color("#" + trim.color.getHexString()), emissiveIntensity: 0.35 });
      const orb = new THREE.Mesh(new THREE.IcosahedronGeometry(12, 0), orbMat);
      orb.position.y = 72;
      weapon.add(shaft, orb);
      // Anéis de bronze no cabo para quebrar o look "bloco sem textura".
      const band0 = new THREE.Mesh(new THREE.TorusGeometry(6, 1.8, 8, 16), metal);
      band0.rotation.x = Math.PI / 2; band0.position.y = 30; weapon.add(band0);
      const band1 = new THREE.Mesh(new THREE.TorusGeometry(5.4, 1.8, 8, 16), metal);
      band1.rotation.x = Math.PI / 2; band1.position.y = 52; weapon.add(band1);
      // Frente do peito é z≈14: z=6 enterrava o cabo dentro do torso.
      weapon.position.set(5, -30, 22);
      weapon.rotation.x = -0.15;
      break;
    }
    case "blade": {
      const blade = new THREE.Mesh(new THREE.BoxGeometry(7, 78, 16), metal);
      blade.position.set(0, 26, 4);
      const guard = new THREE.Mesh(new THREE.BoxGeometry(22, 7, 22), trim);
      weapon.add(blade, guard);
      break;
    }
    case "scythe": {
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(4, 5, 130, 8), dark);
      shaft.position.y = 20;
      const curve = new THREE.Mesh(new THREE.TorusGeometry(26, 4, 6, 14, Math.PI / 1.6), trim);
      curve.position.set(0, 82, 10);
      curve.rotation.z = -0.5;
      weapon.add(shaft, curve);
      break;
    }
    case "hammer": {
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(5, 6, 110, 8), dark);
      shaft.position.y = 18;
      const headMesh = new THREE.Mesh(new THREE.BoxGeometry(42, 34, 34), metal);
      headMesh.position.y = 82;
      weapon.add(shaft, headMesh);
      break;
    }
    case "gauntlet": {
      const forearm = new THREE.Mesh(new THREE.BoxGeometry(22, 30, 18), metal);
      forearm.position.set(0, 10, 6);
      weapon.add(forearm);
      const fist = new THREE.Mesh(new THREE.BoxGeometry(26, 26, 30), metal);
      fist.position.set(0, -6, 6);
      weapon.add(fist);
      const fingers = new THREE.Group();
      fingers.position.set(0, -19, 21);
      for (let i = 0; i < 4; i++) {
        const finger = new THREE.Mesh(new THREE.BoxGeometry(4, 18, 4), metal);
        finger.position.set((i - 1.5) * 5, -9, 0);
        finger.rotation.x = -0.3;
        fingers.add(finger);
      }
      const thumb = new THREE.Mesh(new THREE.BoxGeometry(6, 14, 5), metal);
      thumb.position.set(-11, -3, 2);
      thumb.rotation.z = 0.5;
      fingers.add(thumb);
      weapon.add(fingers);
      break;
    }
    case "bat": {
      const club = new THREE.Mesh(new THREE.CylinderGeometry(5, 11, 78, 8), trim);
      club.position.set(0, 22, 6);
      club.rotation.x = 0.4;
      weapon.add(club);
      break;
    }
    case "crossbow": {
      const bow = new THREE.Mesh(new THREE.TorusGeometry(22, 3, 6, 14, Math.PI), trim);
      bow.rotation.z = Math.PI / 2;
      const stock = new THREE.Mesh(new THREE.BoxGeometry(8, 46, 10), dark);
      stock.position.z = -6;
      weapon.add(bow, stock);
      break;
    }
  }

  return weapon;
}

/**
 * ANIMAÇÃO UNIFICADA - Usa AnimationController para dados da Engine,
 * fallback procedural para modelos legados.
 * 
 * @param {Object} model - { root, parts, controller, animations, source }
 * @param {Object} unit - Estado da unidade
 * @param {number} dt - Delta time
 * @param {number} now - Tempo atual
 */
export function animateModel(model, unit, dt, now) {
  // Se tem controller (dados da Engine), usar ele
  if (model.controller) {
    // Passar spellCasting se a unidade tiver
    if (unit.currentSpell) {
      unit.spellCasting = unit.currentSpell;
    }
    model.controller.update(unit, dt, now);
    return;
  }

  // FALLBACK: Animação procedural legada
  animateProcedural(model, unit, dt, now);
}

/**
 * Animação procedural legada (mantida para compatibilidade).
 */
function animateProcedural(model, unit, dt, now) {
  const { parts } = model;
  const speed = unit.moving || 0;
  
  if (!model._basePose) {
    model._basePose = {};
    for (const [name, part] of Object.entries(parts)) {
      if (part) {
        model._basePose[name] = {
          position: part.position.clone(),
          rotation: part.rotation.clone(),
          scale: part.scale.clone(),
        };
      }
    }
  }

  const base = model._basePose;

  let animState = "idle";
  if (!unit.alive) animState = "death";
  else if (unit.casting > 0 && unit.attackCast > 0) animState = "attack";
  else if (speed > 0.1) animState = "walk";

  // Se tem animação customizada legada (formato Ahri.js antigo)
  if (model.animations && model.animations[animState] && model.animations[animState].keys) {
    applyLegacyCustomAnimation(model, parts, base, model.animations[animState], unit, dt, now);
    return;
  }

  // Procedural puro
  model.phase = (model.phase || 0) + dt * (4 + speed * 9);
  const swing = Math.sin(model.phase);
  const bob = Math.sin(model.phase * 2) * (1.5 + speed * 3);

  applyProceduralAnimation(model, parts, base, swing, bob, speed, unit, dt);
}

/**
 * Aplica animação customizada no formato legado (keyframes por tempo string).
 */
function applyLegacyCustomAnimation(model, parts, base, animData, unit, dt, now) {
  const { duration, loop, keys } = animData;
  
  if (!model._customAnimTime) model._customAnimTime = 0;
  if (!model._currentAnimState) model._currentAnimState = "";
  
  if (model._currentAnimState !== "custom") {
    model._customAnimTime = 0;
    model._currentAnimState = "custom";
  }
  
  model._customAnimTime += dt;
  const animTime = model._customAnimTime;
  
  if (animTime > duration) {
    if (loop) {
      model._customAnimTime = animTime % duration;
    } else {
      model._customAnimTime = duration;
      if (animTime >= duration + 0.1) {
        model._currentAnimState = "";
      }
    }
  }
  
  const t = Math.min(model._customAnimTime, duration) / duration;
  
  // Keyframes são DESLOCAMENTO da pose base (ver champion-data playAnimation).
  for (const [partName, partKeys] of Object.entries(keys)) {
    const mesh = parts[partName];
    const base = base?.[partName];
    if (!mesh || !base) continue;

    const keyTimes = Object.keys(partKeys).map(parseFloat).sort((a,b) => a-b);
    if (keyTimes.length === 0) continue;

    let prevTime = keyTimes[0];
    let nextTime = keyTimes[keyTimes.length - 1];

    for (let i = 0; i < keyTimes.length - 1; i++) {
      if (keyTimes[i] <= animTime && keyTimes[i+1] > animTime) {
        prevTime = keyTimes[i];
        nextTime = keyTimes[i+1];
        break;
      }
    }

    const k1 = partKeys[prevTime.toFixed(2)] || partKeys[prevTime];
    const k2 = partKeys[nextTime.toFixed(2)] || partKeys[nextTime];
    if (!k1 || !k2) continue;

    const localT = (nextTime > prevTime) ? (animTime - prevTime) / (nextTime - prevTime) : 0;
    const easedT = THREE.MathUtils.smootherstep(localT, 0, 1);

    const dPos = new THREE.Vector3().lerpVectors(
      new THREE.Vector3(...(k1.position || [0,0,0])),
      new THREE.Vector3(...(k2.position || [0,0,0])),
      easedT
    );
    if (mesh === model.root) {
      mesh.position.y = base.position.y + dPos.y; // root: só Y do clip (x/z = unidade)
    } else {
      mesh.position.copy(base.position).add(dPos);
    }

    const qBase = new THREE.Quaternion().setFromEuler(base.rotation);
    const q1 = new THREE.Quaternion().setFromEuler(new THREE.Euler(...(k1.rotation || [0,0,0])));
    const q2 = new THREE.Quaternion().setFromEuler(new THREE.Euler(...(k2.rotation || [0,0,0])));
    const qDelta = new THREE.Quaternion().slerpQuaternions(q1, q2, easedT);
    mesh.quaternion.copy(qBase).multiply(qDelta);

    const sLerp = new THREE.Vector3().lerpVectors(
      new THREE.Vector3(...(k1.scale || [1,1,1])),
      new THREE.Vector3(...(k2.scale || [1,1,1])),
      easedT
    );
    mesh.scale.set(base.scale.x * sLerp.x, base.scale.y * sLerp.y, base.scale.z * sLerp.z);
  }
}

/**
 * Animação procedural (fallback).
 */
function applyProceduralAnimation(model, parts, base, swing, bob, speed, unit, dt) {
  if (parts.legL && parts.legR) {
    const stride = 0.55 * speed;
    parts.legL.rotation.x = base.legL.rotation.x + swing * stride;
    parts.legR.rotation.x = base.legR.rotation.x - swing * stride;
  }
  if (parts.armL && parts.armR) {
    const stride = 0.55 * speed;
    parts.armL.rotation.x = base.armL.rotation.x - swing * stride * 0.7;
    parts.armR.rotation.x = base.armR.rotation.x + swing * stride * 0.7;
  }
  if (parts.body) {
    parts.body.position.y = base.body.position.y + bob;
  }
  if (parts.torso) {
    parts.torso.rotation.z = base.torso.rotation.z + swing * 0.04 * speed;
  }
  if (parts.head && parts.torso) {
    parts.head.rotation.y = base.head.rotation.y + Math.sin(model.phase * 0.5) * 0.1 * speed;
  }

  if (parts.armR && parts.torso) {
    if (unit.casting > 0 && unit.attackCast > 0) {
      const t = 1 - unit.casting / unit.attackCast;
      const strike = Math.sin(Math.min(1, t * 1.6) * Math.PI);
      parts.armR.rotation.x = base.armR.rotation.x - 1.5 * strike;
      parts.torso.rotation.y = base.torso.rotation.y - 0.7 * strike;
    } else {
      parts.armR.rotation.x = THREE.MathUtils.lerp(parts.armR.rotation.x, base.armR.rotation.x, 0.6);
      parts.torso.rotation.y = THREE.MathUtils.lerp(parts.torso.rotation.y, base.torso.rotation.y, 0.6);
      if (parts.head) {
        parts.head.rotation.y = THREE.MathUtils.lerp(parts.head.rotation.y, base.head.rotation.y, 0.6);
      }
    }
  }

  if (parts.body) {
    if (!unit.alive) {
      parts.body.rotation.x = Math.min(Math.PI / 2, (parts.body.rotation.x || 0) + dt * 4);
      parts.body.position.y = base.body.position.y - 20;
    } else if (parts.body.rotation.x) {
      parts.body.rotation.x = Math.max(0, parts.body.rotation.x - dt * 4);
      parts.body.position.y = base.body.position.y;
    }
  }
}