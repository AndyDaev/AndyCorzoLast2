import { defineCliConfig } from "sanity/cli";

export default defineCliConfig({
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID || "qeltqlv0",
    dataset: process.env.SANITY_STUDIO_DATASET || "production",
  },
  // Dirección del panel una vez publicado: https://andycorzo.sanity.studio
  studioHost: "andycorzo",
  deployment: { appId: "lxn023uiiq9pd12mx9q7kt11", autoUpdates: true },
});
