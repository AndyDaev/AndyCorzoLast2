import { Fragment } from "react";
import SmartImage from "../../components/SmartImage/SmartImage";
import VideoPlaceholder from "../../components/VideoPlaceholder/VideoPlaceholder";
import { pick } from "../../lib/content";

// Bloques con los que se construye cualquier página de proyecto.
// Reproducen exactamente el marcado y las clases de las páginas originales, así el diseño no cambia.

const VIDEO_STYLE = { display: "block", width: "100%", height: "100%", objectFit: "cover" };

const imageSizes = (count) => (count > 1 ? `(max-width: 900px) 100vw, ${Math.round(100 / count)}vw` : "100vw");

const imageClass = (fit) => {
  if (fit === "natural") return "w-full h-auto";
  if (fit === "contain") return "w-full h-auto object-contain";
  return "w-full h-full object-cover";
};

export const ProjectMedia = ({ item, alt, count = 1, priority = false, style }) => {
  if (item.kind === "video") {
    return (
      <VideoPlaceholder
        src={item.src}
        poster={item.poster}
        className="w-full h-full object-cover"
        autoPlay
        loop
        muted
        playsInline
        lazy={!priority}
        style={style || VIDEO_STYLE}
      />
    );
  }
  return (
    <SmartImage
      src={item.src}
      alt={alt}
      width={item.width || (count > 1 ? 1200 : 1920)}
      sizes={imageSizes(count)}
      priority={priority}
      className={imageClass(item.fit)}
      style={style}
    />
  );
};

const TextSection = ({ section, lang }) => {
  const paragraphs = pick(section.text, lang)
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
  if (paragraphs.length === 0) return null;
  return (
    <div className="project-copy">
      <div className="col"></div>
      <div className="col text-[var(--primary)]">
        {paragraphs.map((p, i) => (
          <Fragment key={i}>
            {i > 0 && <br />}
            <p>{p}</p>
          </Fragment>
        ))}
      </div>
    </div>
  );
};

const MediaSection = ({ section, alt, lang }) => {
  const items = section.items || [];
  const count = items.length;
  const altFor = (item) => pick(item.alt, lang) || alt;
  const extra = section.extraClass ? ` ${section.extraClass}` : "";

  switch (section.layout) {
    // Vídeo destacado centrado con alto fijo (ej. Vision Fest)
    case "feature-video":
      return (
        <div className={`project-video${extra}`}>
          <div className="img full-height-video-container">
            <ProjectMedia item={items[0]} alt={altFor(items[0])} />
          </div>
        </div>
      );

    // Pieza centrada a su tamaño natural (ej. animaciones de Okami)
    case "centered":
      return items.map((item, i) => (
        <div
          key={i}
          className={`project-hero-img-2 img2${extra}`}
          style={{ width: "fit-content", height: "fit-content", margin: "0 auto" }}
        >
          <ProjectMedia item={item} alt={altFor(item)} />
        </div>
      ));

    // Cada pieza a ancho completo, sin márgenes laterales
    case "bare":
      return items.map((item, i) => (
        <div key={i} className={`${item.frame ?? "img2"}${extra}`.trim()}>
          <ProjectMedia item={item} alt={altFor(item)} />
        </div>
      ));

    // Fila con márgenes: 1 pieza ("row-single") o varias en columnas ("row")
    case "row-single":
    case "row":
    default:
      return (
        <div className={`project-imgs${section.layout === "row-single" ? " single-img" : ""}${extra}`}>
          {items.map((item, i) => (
            <div key={i} className={item.frame ?? "img2"}>
              <ProjectMedia item={item} alt={altFor(item)} count={count} />
            </div>
          ))}
        </div>
      );
  }
};

export const ProjectSection = ({ section, alt, lang }) => {
  if (section.type === "text") return <TextSection section={section} lang={lang} />;
  if (section.type === "media") return <MediaSection section={section} alt={alt} lang={lang} />;
  if (section.type === "spacer") return <div className="project-copy" aria-hidden="true"></div>;
  return null;
};
