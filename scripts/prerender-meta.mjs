// Se ejecuta después de `vite build`.
// Crea una copia de build/index.html por cada página (build/<ruta>/index.html) con su propio
// título, descripción y vista previa para redes (Open Graph), y genera build/sitemap.xml.
// Así Google, LinkedIn, WhatsApp, etc. ven los datos correctos sin ejecutar JavaScript.
// La web sigue funcionando igual: React se monta encima como siempre.

import { readFile, writeFile, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildSocialImage } from "../src/lib/images.js";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const BUILD = join(ROOT, "build");
const SITE_URL = "https://www.andycorzo.com";

const content = JSON.parse(await readFile(join(ROOT, "src/content/snapshot.json"), "utf8"));
const template = await readFile(join(BUILD, "index.html"), "utf8");
const es = (v) => (v && typeof v === "object" ? v.es ?? v.en ?? "" : v ?? "");

const defaults = {
  title: es(content.settings?.seo?.title) || "Andy Corzo – Diseñador gráfico",
  description: es(content.settings?.seo?.description),
  image: content.settings?.seo?.image,
};

// Páginas fijas (los textos coinciden con los de cada página en React).
const pages = [
  { path: "/", ...defaults, priority: "1.0" },
  {
    path: "/work",
    title: "Proyectos | Andy Corzo",
    description: "Proyectos de diseño de marca, identidad visual, web y motion graphics de Andy Corzo.",
    priority: "0.9",
  },
  {
    path: "/about",
    title: "Sobre mí | Andy Corzo",
    description: "Andy Corzo, diseñador gráfico y creativo en Gijón, Asturias. Diseño de marca, identidad visual y motion graphics.",
    priority: "0.8",
  },
  {
    path: "/contact",
    title: "Contacto | Andy Corzo",
    description: "Cuéntame tu proyecto de diseño de marca, web o motion graphics y te responderé con un presupuesto a medida.",
    priority: "0.8",
  },
  {
    path: "/faq",
    title: "Preguntas frecuentes | Andy Corzo",
    description: "Cómo trabajo, servicios, plazos y presupuestos para proyectos de diseño de marca, web y motion graphics.",
    priority: "0.5",
  },
  { path: "/privacy", title: "Política de Privacidad | Andy Corzo", description: "Política de privacidad de andycorzo.com.", priority: "0.1" },
  { path: "/legal", title: "Aviso Legal | Andy Corzo", description: "Aviso legal de andycorzo.com.", priority: "0.1" },
  { path: "/cookies", title: "Política de Cookies | Andy Corzo", description: "Política de cookies de andycorzo.com.", priority: "0.1" },
];

// Una página por proyecto publicado.
for (const p of content.projects.filter((x) => x.published !== false)) {
  pages.push({
    path: `/project/${p.slug}`,
    title: `${es(p.title)} | Andy Corzo`,
    description: es(p.seo?.description) || es(p.description),
    image: p.seo?.image || p.cardImage,
    priority: "0.9",
  });
}

const escapeHtml = (s = "") =>
  String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const headFor = (page) => {
  const url = `${SITE_URL}${page.path === "/" ? "/" : page.path}`;
  const image = buildSocialImage(page.image || defaults.image, SITE_URL);
  const t = escapeHtml(page.title);
  const d = escapeHtml(page.description || defaults.description);
  return [
    `<title>${t}</title>`,
    `<meta name="description" content="${d}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Andy Corzo" />`,
    `<meta property="og:locale" content="es_ES" />`,
    `<meta property="og:title" content="${t}" />`,
    `<meta property="og:description" content="${d}" />`,
    `<meta property="og:url" content="${url}" />`,
    image && `<meta property="og:image" content="${escapeHtml(image)}" />`,
    image && `<meta property="og:image:width" content="1200" />`,
    image && `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${t}" />`,
    `<meta name="twitter:description" content="${d}" />`,
    image && `<meta name="twitter:image" content="${escapeHtml(image)}" />`,
  ]
    .filter(Boolean)
    .join("\n    ");
};

const render = (page) =>
  template
    .replace(/<title>[\s\S]*?<\/title>/, "")
    .replace(/<meta name="description"[^>]*>\s*/, "")
    .replace("<!--seo-->", headFor(page));

if (!template.includes("<!--seo-->")) {
  throw new Error('build/index.html no contiene el marcador <!--seo--> (debe estar en index.html).');
}

for (const page of pages) {
  const file = page.path === "/" ? join(BUILD, "index.html") : join(BUILD, page.path, "index.html");
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, render(page));
}

// sitemap.xml
const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map(
    (p) => `  <url>
    <loc>${SITE_URL}${p.path}</loc>
    <lastmod>${today}</lastmod>
    <priority>${p.priority || "0.5"}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;
await writeFile(join(BUILD, "sitemap.xml"), sitemap);

console.log(`SEO: ${pages.length} páginas con metadatos propios + sitemap.xml`);
