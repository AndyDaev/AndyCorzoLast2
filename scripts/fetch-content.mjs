// Se ejecuta antes de cada build (npm run build).
// Si Sanity está configurado, descarga el contenido publicado y actualiza src/content/snapshot.json.
// Así los metadatos SEO y el sitemap usan los datos del panel, y la web tiene una copia de respaldo.
// Si Sanity no está configurado o falla, se mantiene el snapshot actual y el build continúa.

import { readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildQueryUrl, normalizeContent } from "../src/lib/sanity-query.js";
import { mergeTexts } from "../src/lib/texts.js";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SNAPSHOT = join(ROOT, "src/content/snapshot.json");

const loadEnvFile = async (file) => {
  if (!existsSync(file)) return {};
  const out = {};
  for (const line of (await readFile(file, "utf8")).split("\n")) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m) out[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
  return out;
};

const env = { ...(await loadEnvFile(join(ROOT, ".env"))), ...(await loadEnvFile(join(ROOT, ".env.local"))), ...process.env };
const projectId = env.VITE_SANITY_PROJECT_ID || "qeltqlv0";
const dataset = env.VITE_SANITY_DATASET || "production";

if (!projectId) {
  console.log("Contenido: Sanity no configurado, se usa src/content/snapshot.json.");
  process.exit(0);
}

try {
  const res = await fetch(buildQueryUrl({ projectId, dataset, useCdn: false }));
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const content = normalizeContent((await res.json()).result);
  if (!content || content.projects.length === 0) throw new Error("Sanity no devolvió proyectos publicados");

  const current = JSON.parse(await readFile(SNAPSHOT, "utf8"));
  const merged = {
    ...current,
    ...content,
    settings: { ...current.settings, ...(content.settings || {}) },
    faqs: content.faqs?.length ? content.faqs : current.faqs,
    texts: mergeTexts(current.texts, content.texts),
  };
  await writeFile(SNAPSHOT, `${JSON.stringify(merged, null, 2)}\n`);
  console.log(`Contenido: ${merged.projects.length} proyectos descargados de Sanity.`);
} catch (error) {
  console.warn(`Contenido: no se pudo leer Sanity (${error.message}); se usa el snapshot actual.`);
}
