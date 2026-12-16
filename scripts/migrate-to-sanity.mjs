// Sube todo el contenido actual (src/content/snapshot.json) a Sanity:
// proyectos, ajustes y preguntas frecuentes, con sus imágenes y vídeos como archivos de Sanity.
//
// Uso (desde la raíz del repo):
//   node scripts/migrate-to-sanity.mjs            → sube contenido + imágenes y vídeos
//   node scripts/migrate-to-sanity.mjs --dry-run  → solo muestra lo que haría
//   node scripts/migrate-to-sanity.mjs --no-upload → crea el contenido pero deja las imágenes en ImageKit
//   node scripts/migrate-to-sanity.mjs --only-texts → solo crea los "Textos de la web" que aún no existan
//                                                     (no toca proyectos, ajustes ni FAQ ya editados)
//
// Necesita en studio/.env (o en .env.local):
//   SANITY_STUDIO_PROJECT_ID=xxxx
//   SANITY_STUDIO_DATASET=production
//   SANITY_WRITE_TOKEN=xxxx   (sanity.io/manage → API → Tokens → "Editor". Bórralo al terminar.)
//
// Es seguro repetirlo: reemplaza los documentos con los mismos IDs y reutiliza los archivos ya subidos.

import { readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { randomUUID } from "node:crypto";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const args = new Set(process.argv.slice(2));
const DRY = args.has("--dry-run");
const UPLOAD = !args.has("--no-upload");
const ONLY_TEXTS = args.has("--only-texts");
const API_VERSION = "2025-02-19";

// --- configuración -----------------------------------------------------------
const loadEnvFile = async (file) => {
  if (!existsSync(file)) return {};
  const out = {};
  for (const line of (await readFile(file, "utf8")).split("\n")) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m) out[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
  return out;
};
const env = {
  ...(await loadEnvFile(join(ROOT, ".env.local"))),
  ...(await loadEnvFile(join(ROOT, "studio/.env"))),
  ...process.env,
};
const projectId = env.SANITY_STUDIO_PROJECT_ID || env.VITE_SANITY_PROJECT_ID;
const dataset = env.SANITY_STUDIO_DATASET || env.VITE_SANITY_DATASET || "production";
const token = env.SANITY_WRITE_TOKEN;

if (!DRY && (!projectId || !token)) {
  console.error("Falta SANITY_STUDIO_PROJECT_ID o SANITY_WRITE_TOKEN en studio/.env (ver studio/.env.example).");
  process.exit(1);
}

const api = (path) => `https://${projectId}.api.sanity.io/v${API_VERSION}${path}`;
const headers = { Authorization: `Bearer ${token}` };

// --- subida de archivos ----------------------------------------------------------
const uploaded = new Map();
let uploads = 0;

const readSource = async (src) => {
  if (src.startsWith("/")) {
    const file = join(ROOT, "public", decodeURIComponent(src));
    return { body: await readFile(file), type: src.endsWith(".mp4") ? "video/mp4" : undefined, name: basename(file) };
  }
  const res = await fetch(src);
  if (!res.ok) throw new Error(`No se pudo descargar ${src} (${res.status})`);
  const name = decodeURIComponent(basename(new URL(src).pathname));
  return { body: Buffer.from(await res.arrayBuffer()), type: res.headers.get("content-type") || undefined, name };
};

// Devuelve { _type: "image"|"file", asset: { _ref } } o null si no se sube (GIF, --no-upload, dry-run).
const asset = async (src, kind) => {
  if (!src || !UPLOAD || DRY) return null;
  // Sanity no conserva la animación de los GIF al optimizarlos: los GIF se quedan en su URL original.
  if (/\.gif(\?|$)/i.test(src)) return null;
  const key = `${kind}:${src}`;
  if (!uploaded.has(key)) {
    const { body, type, name } = await readSource(src);
    const endpoint = kind === "image" ? "images" : "files";
    const res = await fetch(api(`/assets/${endpoint}/${dataset}?filename=${encodeURIComponent(name)}`), {
      method: "POST",
      headers: { ...headers, ...(type ? { "Content-Type": type } : {}) },
      body,
    });
    if (!res.ok) throw new Error(`Error subiendo ${name}: ${res.status} ${await res.text()}`);
    const { document } = await res.json();
    uploaded.set(key, document._id);
    uploads += 1;
    process.stdout.write(`  ↑ ${name}\n`);
  }
  return { _type: kind === "image" ? "image" : "file", asset: { _type: "reference", _ref: uploaded.get(key) } };
};

// Campo de archivo + URL de respaldo: si se sube, se usa el archivo; si no, queda la URL.
const withAsset = async (src, kind, fileField, urlField) => {
  const a = await asset(src, kind);
  return a ? { [fileField]: a } : src ? { [urlField]: src } : {};
};

const key = () => randomUUID().replace(/-/g, "").slice(0, 12);

const mediaItem = async (item) => {
  const kind = item.kind === "video" ? "video" : "image";
  const out = { _type: "mediaItem", _key: key(), kind };
  if (item.frame !== undefined) out.frame = item.frame;
  if (item.fit) out.fit = item.fit;
  if (item.width) out.width = item.width;
  if (item.alt) out.alt = item.alt;
  Object.assign(out, await withAsset(item.src, kind === "video" ? "file" : "image", kind, "src"));
  if (item.poster) Object.assign(out, await withAsset(item.poster, "image", "poster", "posterUrl"));
  return out;
};

const section = async (s) => {
  if (s.type === "text") return { _type: "textSection", _key: key(), text: s.text };
  if (s.type === "spacer") return { _type: "spacer", _key: key() };
  const out = { _type: "mediaSection", _key: key(), layout: s.layout, items: [] };
  if (s.extraClass) out.extraClass = s.extraClass;
  for (const item of s.items || []) out.items.push(await mediaItem(item));
  return out;
};

// --- documentos ------------------------------------------------------------------
const content = JSON.parse(await readFile(join(ROOT, "src/content/snapshot.json"), "utf8"));
const docs = [];
const textDocs = [];

// "Textos de la web": un documento por sección, con los textos actuales como punto de partida.
const typeName = (section) => `texts${section[0].toUpperCase()}${section.slice(1)}`;
for (const [section, fields] of Object.entries(content.texts || {})) {
  const doc = { _id: `texts-${section}`, _type: typeName(section) };
  for (const [key, value] of Object.entries(fields)) {
    if (section === "about" && key === "photo") Object.assign(doc, await withAsset(value, "image", "photo", "photoUrl"));
    else doc[key] = value;
  }
  textDocs.push(doc);
}

for (const [order, p] of (ONLY_TEXTS ? [] : content.projects).entries()) {
  console.log(`Proyecto: ${p.title.es}`);
  const hero = { kind: p.hero.kind, alt: p.hero.alt, short: Boolean(p.hero.short), frame: p.hero.frame };
  Object.assign(hero, await withAsset(p.hero.src, p.hero.kind === "video" ? "file" : "image", p.hero.kind === "video" ? "video" : "image", "src"));

  const sections = [];
  for (const s of p.sections || []) sections.push(await section(s));

  docs.push({
    _id: `project-${p.slug}`,
    _type: "project",
    published: p.published !== false,
    title: p.title,
    slug: { _type: "slug", current: p.slug },
    order,
    legacyId: p.legacyId,
    client: p.client,
    role: p.role,
    year: p.year,
    categories: p.categories,
    tags: p.tags,
    heading: p.heading,
    description: p.description,
    ...(p.link?.url ? { link: p.link } : {}),
    ...(await withAsset(p.cardImage, "image", "cardImage", "cardImageUrl")),
    ...(p.workImage && p.workImage !== p.cardImage ? await withAsset(p.workImage, "image", "workImage", "workImageUrl") : {}),
    ...(await withAsset(p.hoverVideo, "file", "hoverVideo", "hoverVideoUrl")),
    hero,
    imgAlt: p.imgAlt,
    seo: { description: p.seo?.description },
    sections,
  });
}

const s = content.settings;
if (!ONLY_TEXTS) docs.push({
  _id: "siteSettings",
  _type: "siteSettings",
  available: s.available,
  availableText: s.availableText,
  email: s.email,
  socials: s.socials.map((x) => ({ _key: key(), _type: "social", ...x })),
  servicesTitle: s.servicesTitle,
  servicesCta: s.servicesCta,
  services: s.services.map((x) => ({ _key: key(), _type: "service", ...x })),
  seo: { title: s.seo.title, description: s.seo.description, imageUrl: s.seo.image },
});

if (!ONLY_TEXTS) content.faqs.forEach((f, i) => docs.push({ _id: `faq-${i + 1}`, _type: "faq", order: i, question: f.question, answer: f.answer }));

if (DRY) {
  console.log(`\n[dry-run] Se crearían ${docs.length + textDocs.length} documentos:`, [...docs, ...textDocs].map((d) => d._id).join(", "));
  process.exit(0);
}

const res = await fetch(api(`/data/mutate/${dataset}?returnIds=true`), {
  method: "POST",
  headers: { ...headers, "Content-Type": "application/json" },
  body: JSON.stringify({
    mutations: [
      ...docs.map((doc) => ({ createOrReplace: doc })),
      // Los textos nunca se sobrescriben: si ya existen (quizá editados en el panel), se dejan como están.
      ...textDocs.map((doc) => ({ createIfNotExists: doc })),
    ],
  }),
});
if (!res.ok) {
  console.error(`Error guardando documentos: ${res.status} ${await res.text()}`);
  process.exit(1);
}

console.log(`\nListo: ${docs.length + textDocs.length} documentos en Sanity y ${uploads} archivos subidos.`);
console.log("Recuerda borrar el token de escritura (SANITY_WRITE_TOKEN) cuando no lo necesites.");
