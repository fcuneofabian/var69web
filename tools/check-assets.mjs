#!/usr/bin/env node
/**
 * Valida los assets antes de publicar en Vercel (Linux, distingue mayúsculas).
 *
 * Uso:
 *   node tools/check-assets.mjs
 *
 * Comprueba:
 *   - Que cada ruta referida exista con la misma combinación de mayúsculas/minúsculas.
 *   - Que no haya espacios, backslashes ni rutas absolutas en los assets.
 *   - Que cada <img> tenga alt, width y height, y que las dimensiones coincidan.
 *   - Que ninguna fotografía visible se use dos veces.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const problems = [];
const warnings = [];

function read(relative) {
  return fs.readFileSync(path.join(root, relative), "utf8");
}

function listFiles(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === ".git" || entry.name === "node_modules" || entry.name === ".vercel") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...listFiles(full));
    else out.push(path.relative(root, full).split(path.sep).join("/"));
  }
  return out;
}

const files = listFiles(root);
const exact = new Set(files);
const byLower = new Map(files.map((file) => [file.toLowerCase(), file]));

const assetRefs = new Map();
const ASSET_RE = /\.(?:png|jpe?g|webp|avif|gif|svg|ico|webmanifest|html|css|js|mp4|webm|mov)$/i;

function addRef(url, from) {
  const clean = url.trim().split(/[?#]/)[0];
  if (!clean || /^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(clean)) return;
  if (!ASSET_RE.test(clean)) return;
  if (!assetRefs.has(clean)) assetRefs.set(clean, from);
}

for (const source of ["index.html", "css/styles.css", "js/config.js", "js/data.js", "js/main.js"]) {
  const text = read(source);
  for (const match of text.matchAll(/(?:src|href|content|poster|data-hero-images)\s*=\s*["']([^"']+)["']|url\(\s*["']?([^"')]+)["']?\s*\)/gi)) {
    const value = match[1] || match[2] || "";
    value.split(",").forEach((part) => addRef(part, source));
  }
}

const manifest = JSON.parse(read("site.webmanifest"));
for (const icon of manifest.icons ?? []) addRef(icon.src, "site.webmanifest");

for (const [ref, source] of [...assetRefs].sort()) {
  if (/\\/.test(ref)) problems.push(`Backslash en la ruta: ${ref} (${source})`);
  if (/\s/.test(ref)) problems.push(`Espacio en la ruta: ${JSON.stringify(ref)} (${source})`);

  if (exact.has(ref)) continue;

  const actual = byLower.get(ref.toLowerCase());
  if (actual) {
    problems.push(`Mayúsculas distintas: se referencia "${ref}" pero el archivo es "${actual}" (${source})`);
  } else {
    problems.push(`No existe: ${ref} (${source})`);
  }
}

// Dimensiones reales del archivo (PNG y JPEG) para comparar con width/height.
function imageSize(relative) {
  const buffer = fs.readFileSync(path.join(root, relative));
  if (buffer.length > 24 && buffer[0] === 0x89 && buffer.toString("ascii", 1, 4) === "PNG") {
    return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
  }
  if (buffer.length > 4 && buffer[0] === 0xff && buffer[1] === 0xd8) {
    let offset = 2;
    while (offset + 9 < buffer.length) {
      if (buffer[offset] !== 0xff) {
        offset += 1;
        continue;
      }
      const marker = buffer[offset + 1];
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
        return { width: buffer.readUInt16BE(offset + 7), height: buffer.readUInt16BE(offset + 5) };
      }
      const length = buffer.readUInt16BE(offset + 2);
      if (!length) break;
      offset += 2 + length;
    }
  }
  return null;
}

const html = read("index.html");
const images = [...html.matchAll(/<img\b[^>]*>/gi)].map((match) => match[0]);
const seen = new Map();
const heroSlideImages = new Set(
  String(/data-hero-images\s*=\s*["']([^"']+)["']/i.exec(html)?.[1] || "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean)
);

for (const tag of images) {
  const src = /\bsrc\s*=\s*["']([^"']+)["']/i.exec(tag)?.[1];
  if (!src) {
    problems.push("Hay un <img> sin src.");
    continue;
  }
  const width = Number(/\bwidth\s*=\s*["']?(\d+)/i.exec(tag)?.[1] || 0);
  const height = Number(/\bheight\s*=\s*["']?(\d+)/i.exec(tag)?.[1] || 0);
  const hasAlt = /\balt\s*=\s*["']/i.test(tag);

  if (!hasAlt) problems.push(`<img> sin atributo alt: ${src}`);
  if (!width || !height) problems.push(`<img> sin width/height: ${src}`);

  const previous = seen.get(src);
  if (previous && !heroSlideImages.has(src)) problems.push(`Imagen repetida en la página: ${src}`);
  if (!previous) seen.set(src, true);

  if (exact.has(src) && width && height) {
    const real = imageSize(src);
    if (real && (real.width !== width || real.height !== height)) {
      problems.push(
        `Dimensiones distintas en ${src}: HTML ${width}x${height}, archivo ${real.width}x${real.height}`
      );
    }
  }
}

const videoSources = [...html.matchAll(/<source\b[^>]*src\s*=\s*["']([^"']+)["'][^>]*>/gi)]
  .map((match) => match[1])
  .filter((src) => /\.(mp4|webm|mov)$/i.test(src));

for (const video of videoSources) {
  const file = path.join(root, video);
  if (fs.existsSync(file)) {
    const sizeMb = fs.statSync(file).size / (1024 * 1024);
    if (sizeMb > 12) warnings.push(`Video pesado (${sizeMb.toFixed(1)} MB): ${video}. Recomendado <= 8 MB para la portada.`);
  }
}

if (seen.size < 10) warnings.push(`Solo se detectaron ${seen.size} imágenes visibles; revisa que no falte ninguna.`);

console.log(`Archivos revisados: ${files.length}`);
console.log(`Rutas de assets referidas: ${assetRefs.size}`);
console.log(`Imágenes <img> visibles: ${images.length} (${seen.size} únicas)`);

if (warnings.length) {
  console.log("\nAdvertencias:");
  warnings.forEach((warning) => console.log("  - " + warning));
}

if (problems.length) {
  console.error(`\n${problems.length} problema(s):`);
  problems.forEach((problem) => console.error("  - " + problem));
  process.exit(1);
}

console.log("\nOK: rutas, mayúsculas, dimensiones y uso único de imágenes verificados.");
