import { defineField, defineType } from "sanity";

// Bloques con los que se construye la página de un proyecto. Se añaden, reordenan (arrastrando) y borran libremente.

export const textSection = defineType({
  name: "textSection",
  title: "Texto",
  type: "object",
  fields: [defineField({ name: "text", title: "Texto", type: "localeText", validation: (r) => r.required() })],
  preview: {
    select: { text: "text.es" },
    prepare: ({ text }) => ({ title: "Texto", subtitle: text ? `${text.slice(0, 90)}…` : "" }),
  },
});

export const mediaSection = defineType({
  name: "mediaSection",
  title: "Imágenes / vídeos",
  type: "object",
  fields: [
    defineField({
      name: "layout",
      title: "Disposición",
      type: "string",
      initialValue: "row",
      options: {
        list: [
          { title: "Fila con márgenes (1, 2 o 3 piezas en columnas)", value: "row" },
          { title: "Una pieza con márgenes", value: "row-single" },
          { title: "A ancho completo, una debajo de otra", value: "bare" },
          { title: "Centrada a su tamaño (ideal para animaciones)", value: "centered" },
          { title: "Vídeo destacado (alto fijo)", value: "feature-video" },
        ],
      },
    }),
    defineField({
      name: "items",
      title: "Piezas",
      type: "array",
      of: [{ type: "mediaItem" }],
      validation: (r) => r.min(1),
    }),
    defineField({
      name: "extraClass",
      title: "Clase CSS extra (avanzado)",
      type: "string",
      description: "Por ejemplo pb-6 para añadir espacio debajo.",
    }),
  ],
  preview: {
    select: { layout: "layout", items: "items", media: "items.0.image" },
    prepare: ({ layout, items, media }) => ({
      title: `Imágenes / vídeos (${items ? Object.keys(items).length : 0})`,
      subtitle: layout,
      media,
    }),
  },
});

export const spacer = defineType({
  name: "spacer",
  title: "Espacio",
  type: "object",
  fields: [defineField({ name: "note", title: "Nota (no se muestra)", type: "string" })],
  preview: { prepare: () => ({ title: "Espacio en blanco" }) },
});
