import { TEXT_DOCUMENTS } from "./schemaTypes/texts";

// Menú lateral del panel: Ajustes (único), Proyectos ordenados, Preguntas frecuentes, Testimonios
// y "Textos de la web" (un documento fijo por sección).
export const SINGLETONS = ["siteSettings", ...TEXT_DOCUMENTS.map((d) => d.type)];

export const structure = (S) =>
  S.list()
    .title("Contenido")
    .items([
      S.listItem()
        .title("Ajustes de la web")
        .id("siteSettings")
        .child(S.document().schemaType("siteSettings").documentId("siteSettings").title("Ajustes de la web")),
      S.listItem()
        .title("Textos de la web")
        .id("texts")
        .child(
          S.list()
            .title("Textos de la web")
            .items(
              TEXT_DOCUMENTS.map((doc) =>
                S.listItem().title(doc.title).id(doc.id).child(S.document().schemaType(doc.type).documentId(doc.id).title(doc.title)),
              ),
            ),
        ),
      S.divider(),
      S.listItem()
        .title("Proyectos")
        .schemaType("project")
        .child(S.documentTypeList("project").title("Proyectos").defaultOrdering([{ field: "order", direction: "asc" }])),
      S.listItem()
        .title("Preguntas frecuentes")
        .schemaType("faq")
        .child(S.documentTypeList("faq").title("Preguntas frecuentes").defaultOrdering([{ field: "order", direction: "asc" }])),
      S.listItem().title("Testimonios").schemaType("testimonial").child(S.documentTypeList("testimonial").title("Testimonios")),
    ]);
