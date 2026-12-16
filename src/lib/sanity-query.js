// Consulta GROQ que trae todo el contenido de la web desde Sanity con la MISMA forma que
// src/content/snapshot.json, así la web no distingue de dónde viene.
// La usan el navegador (src/lib/sanity.js) y el build (scripts/fetch-content.mjs).

const MEDIA = `{
  kind,
  "src": coalesce(image.asset->url, video.asset->url, src),
  "poster": coalesce(poster.asset->url, posterUrl),
  alt,
  frame,
  fit,
  width
}`;

// Textos de la web: un documento por sección ("texts-nav", "texts-footer"…). Ver studio/schemaTypes/texts.js.
export const TEXT_SECTIONS = [
  "nav", "home", "work", "project", "about", "contact", "contactForm", "faqPage",
  "footer", "notFound", "cookieBanner", "legalCookies", "legalPrivacy", "legalNotice",
];
const TEXT_PROJECTIONS = { about: `{ ..., "photo": coalesce(photo.asset->url, photoUrl) }` };
const TEXTS = `{
${TEXT_SECTIONS.map((s) => `    "${s}": *[_id == "texts-${s}"][0]${TEXT_PROJECTIONS[s] || ""}`).join(",\n")}
  }`;

export const CONTENT_QUERY = `{
  "texts": ${TEXTS},
  "settings": *[_type == "siteSettings"][0]{
    available,
    availableText,
    email,
    socials[]{ name, url },
    servicesTitle,
    servicesCta,
    services[]{ title, description },
    seo{ title, description, "image": coalesce(image.asset->url, imageUrl) }
  },
  "faqs": *[_type == "faq"] | order(order asc){ question, answer },
  "testimonials": *[_type == "testimonial" && published != false] | order(order asc){
    copy, author, role, "image": image.asset->url
  },
  "projects": *[_type == "project" && published != false && defined(slug.current)] | order(order asc){
    "slug": slug.current,
    legacyId,
    title,
    heading,
    categories,
    tags,
    description,
    client,
    role,
    year,
    link,
    "cardImage": coalesce(cardImage.asset->url, cardImageUrl),
    "workImage": coalesce(workImage.asset->url, workImageUrl, cardImage.asset->url, cardImageUrl),
    "hoverVideo": coalesce(hoverVideo.asset->url, hoverVideoUrl),
    "hero": hero{ ..., "src": coalesce(image.asset->url, video.asset->url, src), "poster": coalesce(poster.asset->url, posterUrl) },
    imgAlt,
    "seo": seo{ description, "image": coalesce(image.asset->url, imageUrl) },
    "sections": sections[]{
      _key,
      "type": select(_type == "textSection" => "text", _type == "mediaSection" => "media", _type == "spacer" => "spacer"),
      text,
      layout,
      extraClass,
      "items": items[]${MEDIA}
    }
  }
}`;

export const SANITY_API_VERSION = "2025-02-19";

export const buildQueryUrl = ({ projectId, dataset, useCdn = true }) =>
  `https://${projectId}.${useCdn ? "apicdn" : "api"}.sanity.io/v${SANITY_API_VERSION}/data/query/${dataset}?query=${encodeURIComponent(CONTENT_QUERY)}`;

// Limpia nulos que devuelve Sanity para que la web use sus valores por defecto.
export const normalizeContent = (data) => {
  if (!data || !Array.isArray(data.projects)) return null;
  // Quita nulos y campos internos de Sanity (_id, _type, _rev…), salvo _key.
  const clean = (obj) => JSON.parse(JSON.stringify(obj, (k, v) => (v === null || (k.startsWith("_") && k !== "_key") ? undefined : v)));
  return clean(data);
};
