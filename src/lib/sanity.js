import { buildQueryUrl, normalizeContent } from "./sanity-query";

// Proyecto de Sanity (público, solo lectura). Se puede cambiar con VITE_SANITY_PROJECT_ID.
const projectId = import.meta.env.VITE_SANITY_PROJECT_ID || "qeltqlv0";
const dataset = import.meta.env.VITE_SANITY_DATASET || "production";

export const isSanityConfigured = Boolean(projectId);

// Descarga el contenido publicado desde la CDN de Sanity (solo lectura, sin claves).
export const fetchSiteContent = async ({ timeoutMs = 4000 } = {}) => {
  if (!isSanityConfigured) return null;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(buildQueryUrl({ projectId, dataset }), { signal: controller.signal });
    if (!res.ok) throw new Error(`Sanity ${res.status}`);
    const { result } = await res.json();
    return normalizeContent(result);
  } finally {
    clearTimeout(timer);
  }
};
