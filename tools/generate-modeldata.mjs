/**
 * Gera `modelData` (modelo COMPLETO da Champion Engine) para campeões que
 * só têm o formato legado (archetype+palette) e caem no fallback procedural —
 * que reconstruía corpo + arma no client (arma dupla + recolorida).
 *
 * Uso: node tools/generate-modeldata.mjs [Ahri|Gunner|Dummy|...]
 * Quem já tem modelData é pulado.
 *
 * O modelo é construído pelo builder DA ENGINE (champion-engine, hierarquia
 * plana) e serializado como o editor serializa (geometria + material + hierarquia),
 * para o jogo inflar direto via buildModelFromData — sem rebuild procedural.
 */
import { readFile, writeFile } from "node:fs/promises";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const WEB = join(HERE, "..");
const VENDOR_THREE = join(WEB, "vendor", "three.module.js");
const ENGINE_BUILDER = join(WEB, "..", "champion-engine", "src", "engine", "model-builder.js");
const TMP = join(HERE, ".engine-builder.tmp.mjs");

// Reescreve o import "three" do builder da Engine para o Three vendorizado.
const engineSrc = (await readFile(ENGINE_BUILDER, "utf8")).replace(
  /from\s+["']three["']/,
  `from ${JSON.stringify(pathToFileURL(VENDOR_THREE).href)}`,
);
await writeFile(TMP, engineSrc, "utf8");
const { buildChampionModel } = await import(pathToFileURL(TMP).href);

function extractGeometryParams(geo) {
  const p = geo.parameters || {};
  switch (geo.type) {
    case "BoxGeometry": return { width: p.width, height: p.height, depth: p.depth };
    case "CylinderGeometry": return { radiusTop: p.radiusTop, radiusBottom: p.radiusBottom, height: p.height, radialSegments: p.radialSegments, heightSegments: p.heightSegments, openEnded: p.openEnded };
    case "SphereGeometry": return { radius: p.radius, widthSegments: p.widthSegments, heightSegments: p.heightSegments };
    case "CircleGeometry": return { radius: p.radius, segments: p.segments };
    case "PlaneGeometry": return { width: p.width, height: p.height };
    case "TorusGeometry": return { radius: p.radius, tube: p.tube, radialSegments: p.radialSegments, tubularSegments: p.tubularSegments, arc: p.arc };
    case "OctahedronGeometry": return { radius: p.radius, detail: p.detail };
    case "IcosahedronGeometry": return { radius: p.radius, detail: p.detail };
    case "CapsuleGeometry": return { radius: p.radius, length: p.length, capSegments: p.capSegments, radialSegments: p.radialSegments };
    case "RingGeometry": return { innerRadius: p.innerRadius, outerRadius: p.outerRadius, thetaSegments: p.thetaSegments };
    case "TorusKnotGeometry": return { radius: p.radius, tube: p.tube, tubularSegments: p.tubularSegments, radialSegments: p.radialSegments };
    default: return {};
  }
}
function extractObject(obj) {
  if (!obj) return null;
  const result = {
    name: obj.name || "",
    position: [obj.position.x, obj.position.y, obj.position.z],
    rotation: [obj.rotation.x, obj.rotation.y, obj.rotation.z],
    scale: [obj.scale.x, obj.scale.y, obj.scale.z],
    visible: obj.visible,
    children: [],
  };
  if (obj.isMesh) {
    const geo = obj.geometry;
    result.geometry = { type: geo.type, parameters: extractGeometryParams(geo) };
    const mat = obj.material;
    if (mat) {
      result.material = {
        type: mat.type,
        color: mat.color ? "#" + mat.color.getHexString() : null,
        emissive: mat.emissive ? "#" + mat.emissive.getHexString() : null,
        emissiveIntensity: mat.emissiveIntensity || 0,
        metalness: mat.metalness || 0,
        roughness: mat.roughness || 1,
        transparent: mat.transparent || false,
        opacity: mat.opacity || 1,
      };
    }
  }
  if (obj.children?.length) {
    for (const child of obj.children) {
      const childData = extractObject(child);
      if (childData) result.children.push(childData);
    }
  }
  return result;
}

const cliArgs = process.argv.slice(2).filter(a => !a.startsWith("--"));
const targets = cliArgs.length ? cliArgs : ["Ahri", "Gunner", "Dummy", "Carry"];

for (const base of targets) {
  const file = join(WEB, "src", "champions", `${base}.js`);
  let text = await readFile(file, "utf8");
  const FORCE = process.argv.includes("--force");
  if (/^\s*modelData:/m.test(text) && !FORCE) { console.log(`${base}: já tem modelData, pulando (use --force para regenerar)`); continue; }
  if (/^\s*modelData:/m.test(text) && FORCE) {
    // Remove o bloco modelData existente e continua para a geração normal.
    text = text.replace(/\n  modelData: \{[\s\S]*?\n  \},\n  animations:/, "\n  animations:");
    console.log(`${base}: modelData antigo removido (--force)`);
    await writeFile(file, text, "utf8");
  }
  const mod = await import(pathToFileURL(file).href);
  const name = Object.keys(mod).find(k => k !== "default");
  const data = name ? mod[name] : mod.default;
  if (!data) { console.log(`${base}: sem dados, pulando`); continue; }

  const model = buildChampionModel(data);
  const root = extractObject(model.root);
  root.name = "root";
  const parts = {};
  for (const partName of ["body", "torso", "head", "armL", "armR", "legL", "legR", "weapon"]) {
    if (model.parts?.[partName]) {
      const partData = extractObject(model.parts[partName]);
      partData.name = partName;
      parts[partName] = partData;
    }
  }
  const modelData = {
    parts,
    root,
    partNames: ["body", "torso", "head", "armL", "armR", "legL", "legR", "weapon"],
    bounds: { height: data.model?.height || 180, radius: data.model?.radius || 65 },
  };

  // Insere modelData antes de animations (top-level, com ou sem aspas).
  const markerRe = /\n\s*"?animations"?:\s*\{/;
  const mIdx = text.search(markerRe);
  if (mIdx === -1) { console.log(`${base}: marcador animations não achado, pulando`); continue; }
  const idx = mIdx;
  const insertion = `\n  modelData: ${JSON.stringify(modelData, null, 2)},`;
  const updated = text.slice(0, idx) + insertion + text.slice(idx);
  await writeFile(file, updated, "utf8");
  console.log(`${base}: modelData gerado (root + ${Object.keys(parts).length} partes, weapon incluída)`);
}
console.log("done");
