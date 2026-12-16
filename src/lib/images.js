// Genera URLs optimizadas (tamaño, calidad y formato automático) según de dónde venga la imagen:
// - ImageKit (imágenes antiguas): transformaciones en la ruta  /tr:w-1200,q-80,f-auto/...
// - Sanity (imágenes subidas desde el panel): parámetros  ?w=1200&q=80&auto=format
// - Cualquier otra (p. ej. /assets/... locales): se devuelve tal cual.

const IMAGEKIT_RE = /^(https:\/\/ik\.imagekit\.io\/[^/]+)\/(?!tr:)(.+)$/;
const SANITY_RE = /^https:\/\/cdn\.sanity\.io\//;

const SRCSET_WIDTHS = [480, 800, 1200, 1600, 1920, 2560];

export const isOptimizable = (src) => typeof src === "string" && (IMAGEKIT_RE.test(src) || SANITY_RE.test(src));

export const buildImageUrl = (src, { width, quality = 80, blur = false } = {}) => {
  if (!src || typeof src !== "string") return src;

  const ik = src.match(IMAGEKIT_RE);
  if (ik) {
    const tr = [width && `w-${width}`, `q-${quality}`, "f-auto", blur && "bl-10"].filter(Boolean).join(",");
    return `${ik[1]}/tr:${tr}/${ik[2]}`;
  }

  if (SANITY_RE.test(src)) {
    const url = new URL(src);
    if (width) url.searchParams.set("w", String(width));
    url.searchParams.set("q", String(quality));
    url.searchParams.set("auto", "format");
    url.searchParams.set("fit", "max");
    if (blur) url.searchParams.set("blur", "30");
    return url.toString();
  }

  return src;
};

// srcset con varios anchos hasta `maxWidth`, para que cada pantalla descargue solo lo que necesita.
export const buildSrcSet = (src, maxWidth = 1920, quality = 80) => {
  if (!isOptimizable(src)) return undefined;
  const widths = [...SRCSET_WIDTHS.filter((w) => w < maxWidth), maxWidth];
  return widths.map((w) => `${buildImageUrl(src, { width: w, quality })} ${w}w`).join(", ");
};

// Miniatura borrosa y diminuta que se muestra mientras carga la imagen real.
export const buildPlaceholderUrl = (src) =>
  isOptimizable(src) ? buildImageUrl(src, { width: 40, quality: 30, blur: true }) : undefined;

// Imagen para compartir en redes (Open Graph): 1200×630 recortada al centro de interés, en JPG.
export const buildSocialImage = (src, siteUrl = "https://www.andycorzo.com") => {
  if (!src || typeof src !== "string") return undefined;
  const ik = src.match(IMAGEKIT_RE);
  if (ik) return `${ik[1]}/tr:w-1200,h-630,fo-auto,q-80,f-jpg/${ik[2]}`;
  if (SANITY_RE.test(src)) {
    const url = new URL(src);
    ["w", "h", "q", "auto", "fit", "blur"].forEach((k) => url.searchParams.delete(k));
    url.searchParams.set("w", "1200");
    url.searchParams.set("h", "630");
    url.searchParams.set("fit", "crop");
    url.searchParams.set("q", "80");
    url.searchParams.set("fm", "jpg");
    return url.toString();
  }
  return src.startsWith("http") ? src : `${siteUrl}${src}`;
};
