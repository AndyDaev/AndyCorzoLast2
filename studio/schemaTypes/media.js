import { defineField, defineType } from "sanity";

// Una pieza visual (imagen o vídeo) dentro de un proyecto.
// "Marco" y "Ajuste" reproducen los estilos originales de la web; normalmente no hace falta tocarlos.

export const FRAME_OPTIONS = [
  { title: "Estándar (img2)", value: "img2" },
  { title: "Proporción 5:4 (img)", value: "img" },
  { title: "Ancho limitado a 1600 px (img3)", value: "img3" },
  { title: "Sin márgenes (img-2)", value: "img-2" },
  { title: "Estándar, ancho completo (img2 w-full)", value: "img2 w-full" },
  { title: "5:4, ancho completo (img w-full)", value: "img w-full" },
  { title: "Estándar, alto automático (img2 w-full aspect-auto)", value: "img2 w-full aspect-auto" },
  { title: "Cabecera (project-hero img2)", value: "project-hero img2" },
  { title: "Ninguno", value: "" },
];

export const mediaItem = defineType({
  name: "mediaItem",
  title: "Imagen o vídeo",
  type: "object",
  fields: [
    defineField({
      name: "kind",
      title: "Tipo",
      type: "string",
      initialValue: "image",
      options: { list: [{ title: "Imagen", value: "image" }, { title: "Vídeo", value: "video" }], layout: "radio", direction: "horizontal" },
    }),
    defineField({
      name: "image",
      title: "Imagen",
      type: "image",
      options: { hotspot: true },
      description: "JPG, PNG o WebP. La web la optimiza sola (tamaño y formato). Para animaciones usa vídeo MP4 en lugar de GIF.",
      hidden: ({ parent }) => parent?.kind === "video",
    }),
    defineField({
      name: "video",
      title: "Vídeo",
      type: "file",
      options: { accept: "video/mp4,video/webm" },
      description: "MP4 (H.264). Idealmente menos de 5 MB: se reproduce en bucle y sin sonido.",
      hidden: ({ parent }) => parent?.kind !== "video",
    }),
    defineField({
      name: "poster",
      title: "Imagen de portada del vídeo (opcional)",
      type: "image",
      hidden: ({ parent }) => parent?.kind !== "video",
    }),
    defineField({
      name: "alt",
      title: "Descripción para accesibilidad y Google (alt)",
      type: "localeString",
      description: "Qué se ve en la imagen. Si lo dejas vacío se usa el texto alternativo general del proyecto.",
      hidden: ({ parent }) => parent?.kind === "video",
    }),
    defineField({
      name: "fit",
      title: "Ajuste",
      type: "string",
      initialValue: "cover",
      options: {
        list: [
          { title: "Rellenar y recortar", value: "cover" },
          { title: "Tamaño natural (sin recortar)", value: "natural" },
          { title: "Contener", value: "contain" },
        ],
      },
      hidden: ({ parent }) => parent?.kind === "video",
    }),
    defineField({ name: "frame", title: "Marco", type: "string", initialValue: "img2", options: { list: FRAME_OPTIONS } }),
    defineField({
      name: "width",
      title: "Ancho máximo en píxeles (avanzado)",
      type: "number",
      description: "Vacío = automático (1920 a ancho completo, 1200 en filas).",
    }),
    defineField({
      name: "src",
      title: "URL externa (avanzado)",
      type: "string",
      description: "Solo si la pieza está alojada fuera de Sanity (p. ej. ImageKit o /assets/...). Si subes un archivo arriba, se usa el archivo.",
    }),
    defineField({ name: "posterUrl", title: "URL de portada externa (avanzado)", type: "string", hidden: ({ parent }) => parent?.kind !== "video" }),
  ],
  preview: {
    select: { kind: "kind", image: "image", src: "src", video: "video.asset.originalFilename", alt: "alt.es" },
    prepare: ({ kind, image, src, video, alt }) => ({
      title: kind === "video" ? `Vídeo: ${video || src || "sin archivo"}` : alt || (src ? src.split("/").pop().split("?")[0] : "Imagen"),
      subtitle: kind === "video" ? "Vídeo" : "Imagen",
      media: image,
    }),
  },
});
