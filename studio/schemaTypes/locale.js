import { defineField, defineType } from "sanity";

// Campos bilingües: cada texto tiene versión en español (obligatoria) e inglés.

export const localeString = defineType({
  name: "localeString",
  title: "Texto (ES / EN)",
  type: "object",
  options: { columns: 2 },
  fields: [
    defineField({ name: "es", title: "Español", type: "string", validation: (r) => r.required() }),
    defineField({ name: "en", title: "English", type: "string" }),
  ],
});

export const localeText = defineType({
  name: "localeText",
  title: "Texto largo (ES / EN)",
  type: "object",
  fields: [
    defineField({
      name: "es",
      title: "Español",
      type: "text",
      rows: 5,
      description: "Deja una línea en blanco para separar párrafos.",
      validation: (r) => r.required(),
    }),
    defineField({ name: "en", title: "English", type: "text", rows: 5 }),
  ],
});

export const localeStringList = defineType({
  name: "localeStringList",
  title: "Lista (ES / EN)",
  type: "object",
  options: { columns: 2 },
  fields: [
    defineField({ name: "es", title: "Español", type: "array", of: [{ type: "string" }], options: { layout: "tags" } }),
    defineField({ name: "en", title: "English", type: "array", of: [{ type: "string" }], options: { layout: "tags" } }),
  ],
});
