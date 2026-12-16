import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./schemaTypes";
import { structure, SINGLETONS } from "./structure";
import { statsTool } from "./tools/StatsTool";

// Valores en studio/.env (ver .env.example).
const projectId = process.env.SANITY_STUDIO_PROJECT_ID || "sin-configurar";
const dataset = process.env.SANITY_STUDIO_DATASET || "production";

export default defineConfig({
  name: "default",
  title: "Andy Corzo · Panel",
  projectId,
  dataset,
  plugins: [structureTool({ title: "Contenido", structure }), statsTool(), visionTool({ title: "Consultas" })],
  schema: {
    types: schemaTypes,
    // "Ajustes de la web" es único: no se puede crear otro desde el botón "+"
    templates: (templates) => templates.filter(({ schemaType }) => !SINGLETONS.includes(schemaType)),
  },
  document: {
    actions: (actions, { schemaType }) =>
      SINGLETONS.includes(schemaType)
        ? actions.filter(({ action }) => ["publish", "discardChanges", "restore"].includes(action))
        : actions,
  },
});
