// Menú lateral del panel: Ajustes (único), Proyectos ordenados, Preguntas frecuentes y Testimonios.
export const SINGLETONS = ["siteSettings"];

export const structure = (S) =>
  S.list()
    .title("Contenido")
    .items([
      S.listItem()
        .title("Ajustes de la web")
        .id("siteSettings")
        .child(S.document().schemaType("siteSettings").documentId("siteSettings").title("Ajustes de la web")),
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
