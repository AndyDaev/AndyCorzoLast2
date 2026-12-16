// Utilidades para leer contenido bilingüe ({ es, en }) venga de Sanity o del snapshot local.

// LanguageContext usa "ES" / "EN"; el contenido usa "es" / "en".
export const toLang = (language) => (language === "EN" ? "en" : "es");

// Devuelve el texto en el idioma pedido, con el otro idioma como respaldo.
export const pick = (value, lang) => {
  if (value == null) return "";
  if (typeof value === "string" || Array.isArray(value)) return value;
  return value[lang] ?? value.es ?? value.en ?? "";
};

export const projectPath = (project) => `/project/${project.slug}`;
