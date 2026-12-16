import { useEffect, useMemo, useState } from "react";
import snapshot from "../content/snapshot.json";
import { fetchSiteContent, isSanityConfigured } from "../lib/sanity";
import { ContentContext } from "./content-context";
import { mergeTexts } from "../lib/texts";

// Une lo que llega de Sanity con la copia local: si a Sanity le falta algo, se usa lo local.
const merge = (remote) => ({
  ...snapshot,
  ...remote,
  settings: { ...snapshot.settings, ...(remote?.settings || {}) },
  faqs: remote?.faqs?.length ? remote.faqs : snapshot.faqs,
  projects: remote?.projects?.length ? remote.projects : snapshot.projects,
  texts: mergeTexts(snapshot.texts, remote?.texts),
});

/**
 * Proporciona el contenido a toda la web.
 * - Con Sanity configurado: lo descarga al entrar (mientras se ve la pantalla de carga) y,
 *   si falla o tarda más de 4 s, usa la copia local src/content/snapshot.json.
 * - Sin Sanity: usa directamente la copia local.
 */
export const ContentProvider = ({ children }) => {
  const [content, setContent] = useState(snapshot);
  const [ready, setReady] = useState(!isSanityConfigured);

  useEffect(() => {
    if (!isSanityConfigured) return undefined;
    let cancelled = false;
    fetchSiteContent()
      .then((remote) => {
        if (!cancelled && remote) setContent(merge(remote));
      })
      .catch(() => {
        /* sin conexión con Sanity: se queda la copia local */
      })
      .finally(() => {
        if (!cancelled) setReady(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const value = useMemo(() => {
    const projects = (content.projects || []).filter((p) => p.published !== false);
    return { content: { ...content, projects }, ready };
  }, [content, ready]);

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
};

export default ContentProvider;
