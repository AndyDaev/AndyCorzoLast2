import { useContext } from "react";
import { Link, useParams } from "react-router-dom";
import { ReactLenis } from "lenis/react";
import { LanguageContext } from "../../context/LanguageContext";
import { useContent } from "../../context/content-context";
import { pick, projectPath, toLang } from "../../lib/content";
import ProjectsFooter from "../../components/ProjectsFooter/ProjectsFooter";
import Seo from "../../components/Seo/Seo";
import Transition from "../../components/Transition/Transition";
import { ProjectMedia, ProjectSection } from "./ProjectSections";
import "./Project.css";

const LABELS = {
  es: { client: "Cliente", role: "Rol", year: "Año", next: "Siguiente Proyecto", prev: "Proyecto Anterior" },
  en: { client: "Client", role: "Role", year: "Year", next: "Next Project", prev: "Previous Project" },
};

// Cabecera: imagen o vídeo a pantalla completa. "short" = cabecera más baja (50vh).
const SHORT_HERO_STYLE = {
  width: "100vw",
  maxWidth: "100vw",
  minHeight: "40vh",
  height: "50vh",
  overflow: "hidden",
  position: "relative",
};
const SHORT_MEDIA_STYLE = {
  width: "100vw",
  maxWidth: "100vw",
  height: "100%",
  minHeight: "40vh",
  objectFit: "cover",
  display: "block",
};

const ProjectHero = ({ hero, lang }) => {
  if (!hero?.src) return null;
  return (
    <div className={hero.frame || "project-hero-img"} style={hero.short ? SHORT_HERO_STYLE : undefined}>
      <ProjectMedia
        item={hero}
        alt={pick(hero.alt, lang)}
        priority
        style={hero.short ? SHORT_MEDIA_STYLE : undefined}
      />
    </div>
  );
};

const ProjectPage = () => {
  const { slug } = useParams();
  const { language } = useContext(LanguageContext);
  const lang = toLang(language);
  const t = LABELS[lang];
  const { projects } = useContent();

  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  if (!project) return null; // App redirige antes si el slug no existe

  const next = projects[(index + 1) % projects.length];
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const imgAlt = pick(project.imgAlt, lang) || pick(project.title, lang);
  const tags = pick(project.tags, lang) || [];

  return (
    <ReactLenis root>
      <Seo
        title={`${pick(project.title, lang)} | Andy Corzo`}
        description={pick(project.seo?.description, lang) || pick(project.description, lang)}
        image={project.seo?.image || project.cardImage}
        path={projectPath(project)}
      />
      <div className="project">
        <div className="conainer">
          <ProjectHero hero={project.hero} lang={lang} />

          <div className="project-info">
            <div className="col">
              <div className="project-client">
                <p>
                  {t.client} &#x2192; {project.client}
                </p>
              </div>
              <div className="project-studio">
                <p>
                  {t.role} &#x2192; {pick(project.role, lang)}
                </p>
              </div>
            </div>
            <div className="col">
              <div className="project-year">
                <p>
                  {t.year} &#x2192; {project.year}
                </p>
              </div>
            </div>
          </div>

          <div className="project-copy">
            <div className="col">
              <h1 className="text-[var(--primary)]">{pick(project.heading, lang) || pick(project.title, lang)}</h1>
            </div>

            <div className="col">
              <p className="project-info">{pick(project.description, lang)}</p>

              <div className="project-sub-info project-info">
                <div className="sub-col">
                  {tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                {project.link?.url && (
                  <div className="sub-col">
                    <a
                      href={project.link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-umami-event="proyecto_web_externa"
                      data-umami-event-project={project.slug}
                    >
                      <span>&#x2192; {pick(project.link.label, lang)}</span>
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>

          {(project.sections || []).map((section, i) => (
            <ProjectSection key={section._key || i} section={section} alt={imgAlt} lang={lang} />
          ))}

          <ProjectsFooter excludeSlug={project.slug} />

          <div
            className="next-project-cta"
            style={{ flexDirection: "column", gap: "0.5rem", justifyContent: "center", alignItems: "center", display: "flex" }}
          >
            <Link
              to={projectPath(next)}
              style={{ textDecoration: "none" }}
              data-umami-event="siguiente_proyecto"
              data-umami-event-project={next.slug}
            >
              <h1 className="text-[var(--primary)]" style={{ fontSize: "4.5rem", fontWeight: "bold" }}>
                {t.next}
              </h1>
            </Link>
            <Link to={projectPath(prev)} style={{ textDecoration: "none", marginTop: "0.5rem" }}>
              <span style={{ fontSize: "2.2rem", color: "var(--primary)", opacity: 0.85, fontWeight: "normal" }}>
                &larr; {t.prev}
              </span>
            </Link>
          </div>
        </div>
      </div>
    </ReactLenis>
  );
};

export default Transition(ProjectPage);
