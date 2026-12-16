import { defineField, defineType } from "sanity";

// "Textos de la web": un documento por sección de la web. Cada campo tiene versión ES y EN.
// Si dejas un campo vacío, la web usa el texto por defecto (el que tenía antes).
// Los nombres de los campos coinciden con src/content/snapshot.json → texts.

const S = "localeString"; // texto corto
const T = "localeText"; // texto largo (párrafos separados por una línea en blanco)
const L = "localeStringList"; // lista de opciones
const H = "html"; // texto largo que admite HTML básico (páginas legales)

export const TEXT_SECTIONS = [
  {
    name: "nav",
    title: "Menú",
    fields: [
      ["home", "Inicio", S],
      ["work", "Proyectos", S],
      ["about", "Sobre mí", S],
      ["contact", "Contacto", S],
    ],
  },
  {
    name: "home",
    title: "Página de inicio",
    fields: [
      ["heroLine1", "Cabecera: primera línea (nombre)", S],
      ["heroLine2", "Cabecera: segunda línea (apellido)", S],
      ["trail1", "Mensaje sobre la cabecera (ordenador)", S],
      ["trail2", "Indicación (ordenador)", S],
      ["trailMobile1", "Mensaje sobre la cabecera (móvil)", S],
      ["trailMobile2", "Indicación (móvil)", S],
      ["projectsTitle", "Título de la sección de proyectos", S],
      ["seeMore", "Botón «Ver más»", S],
    ],
  },
  {
    name: "work",
    title: "Página de proyectos (Work)",
    fields: [
      ["title", "Título", S],
      ["allFilter", "Filtro «Todos»", S],
      ["seoTitle", "SEO: título de la pestaña", S],
      ["seoDescription", "SEO: descripción para Google", T],
    ],
  },
  {
    name: "project",
    title: "Página de cada proyecto",
    fields: [
      ["client", "Etiqueta «Cliente»", S],
      ["role", "Etiqueta «Rol»", S],
      ["year", "Etiqueta «Año»", S],
      ["next", "Enlace «Siguiente proyecto»", S],
      ["prev", "Enlace «Proyecto anterior»", S],
      ["moreProjects", "Título «Más proyectos»", S],
      ["seeAll", "Botón «Ver todos»", S],
    ],
  },
  {
    name: "about",
    title: "Página Sobre mí",
    fields: [
      ["greeting", "Saludo grande", S],
      ["title", "Título", S],
      ["body", "Texto (un párrafo por bloque, separados por una línea en blanco)", T],
      ["photo", "Foto", "image"],
      ["photoAlt", "Descripción de la foto (alt)", S],
      ["seoTitle", "SEO: título de la pestaña", S],
      ["seoDescription", "SEO: descripción para Google", T],
    ],
  },
  {
    name: "contact",
    title: "Página de contacto",
    fields: [
      ["title", "Título", S],
      ["subtitle", "Subtítulo", S],
      ["seoTitle", "SEO: título de la pestaña", S],
      ["seoDescription", "SEO: descripción para Google", T],
    ],
  },
  {
    name: "contactForm",
    title: "Formulario de contacto",
    fields: [
      ["primary", "Texto superior izquierdo", S],
      ["secondary", "Texto superior central", S],
      ["header", "Título", S],
      ["message", "Texto de invitación", T],
      ["available", "Texto de disponibilidad", S],
      ["namePlaceholder", "Campo nombre", S],
      ["emailPlaceholder", "Campo email", S],
      ["projectTypeLabel", "Desplegable tipo de proyecto", S],
      ["projectTypes", "Opciones de tipo de proyecto", L],
      ["budgetLabel", "Desplegable presupuesto", S],
      ["budgets", "Opciones de presupuesto", L],
      ["messagePlaceholder", "Campo mensaje", S],
      ["send", "Botón enviar", S],
      ["sending", "Mensaje «Enviando…»", S],
      ["success", "Mensaje de envío correcto", S],
      ["error", "Mensaje de error ({email} se cambia por tu email)", S],
    ],
  },
  {
    name: "faqPage",
    title: "Página de preguntas frecuentes",
    fields: [
      ["title", "Título (pulsa Intro para partirlo en dos líneas)", T],
      ["seoTitle", "SEO: título de la pestaña", S],
      ["seoDescription", "SEO: descripción para Google", T],
    ],
  },
  {
    name: "footer",
    title: "Pie de página",
    fields: [
      ["primary", "Frase principal (va encima del email)", S],
      ["secondary", "Texto secundario", T],
      ["button", "Botón de contacto", S],
      ["home", "Enlace Inicio", S],
      ["work", "Enlace Proyectos", S],
      ["about", "Enlace Sobre mí", S],
      ["contact", "Enlace Contacto", S],
      ["nameLine1", "Nombre grande: primera línea", S],
      ["nameLine2", "Nombre grande: segunda línea", S],
      ["credit", "Crédito", S],
      ["cookies", "Enlace Cookies", S],
      ["legal", "Enlace Aviso legal", S],
      ["privacy", "Enlace Privacidad", S],
    ],
  },
  {
    name: "notFound",
    title: "Página 404",
    fields: [
      ["title", "Título", S],
      ["description", "Texto", S],
    ],
  },
  {
    name: "cookieBanner",
    title: "Aviso de cookies",
    fields: [
      ["mainText", "Texto principal", T],
      ["readMore", "Enlace «Leer más»", S],
      ["denyAll", "Botón rechazar", S],
      ["personalize", "Botón personalizar", S],
      ["acceptAll", "Botón aceptar", S],
      ["essentialCookies", "Título cookies esenciales", S],
      ["essentialDesc", "Descripción cookies esenciales", T],
      ["analyticsCookies", "Título cookies de análisis", S],
      ["analyticsDesc", "Descripción cookies de análisis", T],
      ["marketingCookies", "Título cookies de marketing", S],
      ["marketingDesc", "Descripción cookies de marketing", T],
      ["cancel", "Botón cancelar", S],
      ["savePreferences", "Botón guardar", S],
    ],
  },
  ...[
    ["legalCookies", "Política de cookies"],
    ["legalPrivacy", "Política de privacidad"],
    ["legalNotice", "Aviso legal"],
  ].map(([name, title]) => ({
    name,
    title,
    fields: [
      ["title", "Título", S],
      ["body", "Texto (admite HTML básico: <b>, <br/>, <a href>, <ul><li>)", H],
      ["seoDescription", "SEO: descripción para Google", T],
    ],
  })),
];

const typeName = (section) => `texts${section[0].toUpperCase()}${section.slice(1)}`;

const fieldFor = ([name, title, kind]) => {
  if (kind === "image") return defineField({ name, title, type: "image", options: { hotspot: true } });
  if (kind === H) {
    return defineField({
      name,
      title,
      type: "object",
      fields: [
        defineField({ name: "es", title: "Español", type: "text", rows: 20 }),
        defineField({ name: "en", title: "English", type: "text", rows: 20 }),
      ],
    });
  }
  return defineField({ name, title, type: kind });
};

export const textTypes = TEXT_SECTIONS.map((section) =>
  defineType({
    name: typeName(section.name),
    title: section.title,
    type: "document",
    fields: [
      ...section.fields.map(fieldFor),
      ...(section.name === "about"
        ? [defineField({ name: "photoUrl", title: "Foto: URL externa (avanzado, si no subes foto)", type: "url" })]
        : []),
    ],
    preview: { prepare: () => ({ title: section.title }) },
  }),
);

export const TEXT_DOCUMENTS = TEXT_SECTIONS.map((section) => ({
  id: `texts-${section.name}`,
  type: typeName(section.name),
  title: section.title,
}));
