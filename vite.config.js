import { defineConfig, loadEnv } from "vite";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";

// Añade la analítica de Umami (sin cookies) solo si hay un website id configurado
// (ID público de andycorzo.com; se puede cambiar con VITE_UMAMI_WEBSITE_ID). data-domains evita contar visitas en local.
const umami = (websiteId) => ({
  name: "umami-analytics",
  transformIndexHtml() {
    if (!websiteId) return [];
    return [
      {
        tag: "script",
        attrs: {
          defer: true,
          src: "https://cloud.umami.is/script.js",
          "data-website-id": websiteId,
          "data-domains": "andycorzo.com,www.andycorzo.com",
        },
        injectTo: "head",
      },
    ];
  },
});

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  return {
    plugins: [react(), tailwindcss(), umami(env.VITE_UMAMI_WEBSITE_ID || "05db7267-92d3-426a-8c14-748795bfa00a")],
    build: {
      outDir: "build",
      // Archivos con hash (JS/CSS) en /static: se cachean 1 año. /assets queda para tus imágenes y vídeos.
      assetsDir: "static",
      rollupOptions: {
        output: {
          // Separa librerías pesadas para cachearlas y cargarlas en paralelo
          manualChunks: {
            react: ["react", "react-dom", "react-router-dom"],
            gsap: ["gsap", "gsap/ScrollTrigger"],
            motion: ["framer-motion"],
          },
        },
      },
    },
  };
});
