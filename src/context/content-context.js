import { createContext, useContext, useMemo } from "react";
import snapshot from "../content/snapshot.json";
import { LanguageContext } from "./LanguageContext";
import { toLang } from "../lib/content";
import { pickText } from "../lib/texts";

// Contenido de la web (proyectos, ajustes, FAQ, textos). Por defecto, la copia local en src/content/snapshot.json.
export const ContentContext = createContext({ content: snapshot, ready: true });

export const useContent = () => useContext(ContentContext).content;
export const useContentReady = () => useContext(ContentContext).ready;

// Textos de una sección ("footer", "contactForm"…) ya en el idioma actual: t.primary, t.budgets…
export const useTexts = (section) => {
  const { texts } = useContent();
  const { language } = useContext(LanguageContext);
  return useMemo(() => {
    const lang = toLang(language);
    const values = texts?.[section] || snapshot.texts?.[section] || {};
    return Object.fromEntries(Object.entries(values).map(([key, value]) => [key, pickText(value, lang)]));
  }, [texts, section, language]);
};
