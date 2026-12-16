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

export const CONTENT_QUERY = `{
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
  const clean = (obj) => JSON.parse(JSON.stringify(obj, (_k, v) => (v === null ? undefined : v)));
  return clean(data);
};
