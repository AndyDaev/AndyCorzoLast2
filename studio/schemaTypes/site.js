import { defineField, defineType } from "sanity";

// Ajustes generales de la web (documento único).
export const siteSettings = defineType({
  name: "siteSettings",
  title: "Ajustes de la web",
  type: "document",
  groups: [
    { name: "freelance", title: "Disponibilidad y servicios", default: true },
    { name: "contact", title: "Contacto y redes" },
    { name: "seo", title: "SEO por defecto" },
  ],
  fields: [
    defineField({
      name: "available",
      title: "Disponible para proyectos freelance",
      type: "boolean",
      initialValue: true,
      group: "freelance",
      description: "Muestra el distintivo verde en la portada.",
    }),
    defineField({ name: "availableText", title: "Texto del distintivo", type: "localeString", group: "freelance" }),
    defineField({ name: "servicesTitle", title: "Título de la sección de servicios", type: "localeString", group: "freelance" }),
    defineField({ name: "servicesCta", title: "Texto del botón de servicios", type: "localeString", group: "freelance" }),
    defineField({
      name: "services",
      title: "Servicios",
      type: "array",
      group: "freelance",
      of: [
        {
          type: "object",
          name: "service",
          fields: [
            defineField({ name: "title", title: "Servicio", type: "localeString", validation: (r) => r.required() }),
            defineField({ name: "description", title: "Descripción corta", type: "localeString" }),
          ],
          preview: { select: { title: "title.es", subtitle: "description.es" } },
        },
      ],
    }),
    defineField({ name: "email", title: "Email de contacto", type: "string", group: "contact" }),
    defineField({
      name: "socials",
      title: "Redes sociales",
      type: "array",
      group: "contact",
      of: [
        {
          type: "object",
          name: "social",
          fields: [
            defineField({ name: "name", title: "Red", type: "string" }),
            defineField({ name: "url", title: "URL", type: "url" }),
          ],
          preview: { select: { title: "name", subtitle: "url" } },
        },
      ],
    }),
    defineField({
      name: "seo",
      title: "SEO por defecto",
      type: "object",
      group: "seo",
      fields: [
        defineField({ name: "title", title: "Título de la web", type: "localeString" }),
        defineField({ name: "description", title: "Descripción", type: "localeString" }),
        defineField({ name: "image", title: "Imagen al compartir", type: "image" }),
        defineField({ name: "imageUrl", title: "Imagen al compartir: URL externa (avanzado)", type: "string" }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "Ajustes de la web" }) },
});

export const faq = defineType({
  name: "faq",
  title: "Pregunta frecuente",
  type: "document",
  fields: [
    defineField({ name: "question", title: "Pregunta", type: "localeString", validation: (r) => r.required() }),
    defineField({ name: "answer", title: "Respuesta", type: "localeText", validation: (r) => r.required() }),
    defineField({ name: "order", title: "Orden", type: "number", initialValue: 0 }),
  ],
  orderings: [{ title: "Orden", name: "orderAsc", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "question.es", subtitle: "answer.es" } },
});

export const testimonial = defineType({
  name: "testimonial",
  title: "Testimonio",
  type: "document",
  description: "Solo testimonios reales, con permiso del cliente.",
  fields: [
    defineField({ name: "published", title: "Publicado", type: "boolean", initialValue: true }),
    defineField({ name: "copy", title: "Testimonio", type: "localeText", validation: (r) => r.required() }),
    defineField({ name: "author", title: "Nombre", type: "string", validation: (r) => r.required() }),
    defineField({ name: "role", title: "Cargo y empresa", type: "string", description: "Ej. Presidenta, Asociación Altavoz" }),
    defineField({ name: "image", title: "Foto o logo", type: "image", options: { hotspot: true } }),
    defineField({ name: "order", title: "Orden", type: "number", initialValue: 0 }),
  ],
  preview: { select: { title: "author", subtitle: "role", media: "image" } },
});
