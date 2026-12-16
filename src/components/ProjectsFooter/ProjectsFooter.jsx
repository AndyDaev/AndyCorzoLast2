import { useContext, useMemo } from "react";
import { Link } from "react-router-dom";
import SmartImage from "../SmartImage/SmartImage";
import { LanguageContext } from "../../context/LanguageContext";
import { useContent } from "../../context/content-context";
import { pick, projectPath, toLang } from "../../lib/content";
import "./ProjectsFooter.css";

// "Más proyectos": hasta 3 proyectos distintos del actual, al final de cada página de proyecto.
const ProjectsFooter = ({ excludeSlug }) => {
  const { language } = useContext(LanguageContext);
  const lang = toLang(language);
  const { projects } = useContent();

  const items = useMemo(() => projects.filter((p) => p.slug !== excludeSlug).slice(0, 3), [projects, excludeSlug]);

  return (
    <div className="projects-footer">
      <div className="projects-footer-header">
        <h4>{lang === "en" ? "More projects" : "Más proyectos"}</h4>
        <Link to="/work" className="see-all-link">
          {lang === "en" ? "See all" : "Ver todos"}
        </Link>
      </div>
      <div className="projects-footer-grid">
        {items.map((item) => (
          <Link
            key={item.slug}
            to={projectPath(item)}
            className="projects-footer-item"
            data-umami-event="proyecto_click"
            data-umami-event-project={item.slug}
            data-umami-event-from="mas_proyectos"
          >
            <div className="projects-footer-img">
              <SmartImage src={item.cardImage} alt={pick(item.title, lang)} width={1100} sizes="(max-width: 900px) 100vw, 33vw" />
            </div>
            <div className="projects-footer-info">
              <span className="projects-footer-name">{pick(item.title, lang)}</span>
              <span className="projects-footer-cat">{pick(item.categories, lang).join(" • ")}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default ProjectsFooter;
