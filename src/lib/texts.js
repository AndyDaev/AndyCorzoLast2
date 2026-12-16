// Textos de la web (menú, pie, formulario, páginas…), editables en Sanity → "Textos de la web".
// Los valores por defecto viven en src/content/snapshot.json → texts. Un campo vacío en el panel
// no borra el texto: se usa el valor por defecto en ese idioma.

const isFilled = (v) => (Array.isArray(v) ? v.length > 0 : typeof v === "string" ? v.trim() !== "" : v != null);

const isLocale = (v) => v && typeof v === "object" && !Array.isArray(v);

const mergeValue = (def, remote) => {
  if (isLocale(def) || isLocale(remote)) {
    const out = { ...(isLocale(def) ? def : {}) };
    for (const [lang, value] of Object.entries(isLocale(remote) ? remote : {})) {
      if (!lang.startsWith("_") && isFilled(value)) out[lang] = value;
    }
    return out;
  }
  return isFilled(remote) ? remote : def;
};

// Une los textos por defecto con los del panel, sección a sección y campo a campo.
export const mergeTexts = (defaults = {}, remote = {}) => {
  const out = {};
  for (const section of new Set([...Object.keys(defaults), ...Object.keys(remote || {})])) {
    const def = defaults[section] || {};
    const rem = remote?.[section] || {};
    out[section] = {};
    for (const key of new Set([...Object.keys(def), ...Object.keys(rem)])) {
      if (key.startsWith("_")) continue;
      out[section][key] = mergeValue(def[key], rem[key]);
    }
  }
  return out;
};

// Texto de un campo en el idioma pedido ("es" | "en"), con el otro idioma de respaldo.
export const pickText = (value, lang) => {
  if (value == null) return "";
  if (typeof value === "string" || Array.isArray(value)) return value;
  return isFilled(value[lang]) ? value[lang] : value.es ?? value.en ?? "";
};
