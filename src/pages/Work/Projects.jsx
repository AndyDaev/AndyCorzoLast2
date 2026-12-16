import { useEffect, useState, useRef, useContext } from "react";
import { Link } from "react-router-dom";
import { ReactLenis } from "lenis/react";
import AnimatedCopy from "../../components/AnimatedCopy/AnimatedCopy";
import gsap from "gsap";
import Transition from "../../components/Transition/Transition";
import SmartImage from "../../components/SmartImage/SmartImage";
import Seo from "../../components/Seo/Seo";
import { LanguageContext } from "../../context/LanguageContext";
import { useContent } from "../../context/content-context";
import { pick, projectPath, toLang } from "../../lib/content";
import "./Projects.css";
import Footer from "../../components/Footer/Footer";

const ES = {
  title: "Proyectos"
};

const EN = {
  title: "Projects"
};

const Projects = () => {
  const containerRef = useRef(null);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const { language } = useContext(LanguageContext);
  const lang = toLang(language);
  const { projects } = useContent();
  const projectsData = projects.map((p) => ({
    slug: p.slug,
    name: pick(p.title, lang),
    category: pick(p.categories, lang),
    img: { static: p.workImage || p.cardImage, video: p.hoverVideo },
  }));
  const langObj = language === "EN" ? EN : ES;


  // Helper function to normalize category to array format
  const getCategories = (item) => {
    return Array.isArray(item.category) ? item.category : [item.category];
  };

  // Get unique categories from all projects (handling both string and array formats)
  const allCategories = projectsData.flatMap(item => getCategories(item));
  const categories = ["all", ...new Set(allCategories)];
  
  // Filter projects based on selected category (check if project has the category)
  const filteredProjects = selectedCategory === "all" 
    ? projectsData 
    : projectsData.filter(item => getCategories(item).includes(selectedCategory));

  useEffect(() => {
    if (!containerRef.current || filteredProjects.length === 0) return;

    // Initial animation for grid items
    const tl = gsap.timeline();
    const projectItems = containerRef.current.querySelectorAll(".project-grid-item");
    
    // Animate items in
    tl.fromTo(projectItems, 
      { opacity: 0, y: 50 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out"
      }
    );

    return () => {
      tl.kill();
    };
  }, [filteredProjects, selectedCategory]);

  const handleMouseEnter = (e) => {
    const container = e.currentTarget;
    const staticImg = container.querySelector('.static-img');
    const video = container.querySelector('video.video-preview');
    
    if (staticImg && video) {
      gsap.to(staticImg, {
        opacity: 0,
        duration: 0.3,
        onComplete: () => {
          video.style.display = 'block';
          video.currentTime = 0;
          video.play();
          gsap.to(video, {
            opacity: 1,
            duration: 0.3
          });
        }
      });
    }
  };

  const handleMouseLeave = (e) => {
    const container = e.currentTarget;
    const staticImg = container.querySelector('.static-img');
    const video = container.querySelector('video.video-preview');
    
    if (staticImg && video) {
      gsap.to(video, {
        opacity: 0,
        duration: 0.3,
        onComplete: () => {
          video.pause();
          video.style.display = 'none';
          gsap.to(staticImg, {
            opacity: 1,
            duration: 0.3
          });
        }
      });
    }
  };

  return (
    <>
      <Seo
        title={lang === "en" ? "Projects | Andy Corzo" : "Proyectos | Andy Corzo"}
        description={
          lang === "en"
            ? "Branding, visual identity, web and motion graphics projects by Andy Corzo."
            : "Proyectos de diseño de marca, identidad visual, web y motion graphics de Andy Corzo."
        }
        path="/work"
      />
      <ReactLenis root>
        <div className="projects" ref={containerRef}>
          <div className="container">
            <div className="projects-header">
              <AnimatedCopy 
                tag="h1" 
                animateOnScroll={false} 
                delay={1}
                className="projects-title"
                style={{ paddingTop: '100px' }}
              >
                {langObj.title}
              </AnimatedCopy>
            </div>
            
            {/* Category Filter */}
            <div className="category-filters">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`category-filter ${selectedCategory === category ? 'active' : ''}`}
                >
                  {category === "all" 
                    ? (language === "EN" ? "All" : "Todos")
                    : category}
                </button>
              ))}
            </div>

            {/* Projects Grid */}
            <div className="projects-grid">
              {filteredProjects.map((project, idx) => (
                <div className="project-grid-item" key={project.slug}>
                  <div className="project-item">
                    <Link
                      to={projectPath(project)}
                      data-umami-event="proyecto_click"
                      data-umami-event-project={project.slug}
                      data-umami-event-from="work"
                    >
                      <div
                        className="projects-img"
                        onMouseEnter={handleMouseEnter}
                        onMouseLeave={handleMouseLeave}
                      >
                        {/* Imagen fija */}
                        <SmartImage
                          src={project.img.static}
                          alt={project.name}
                          width={1000}
                          sizes="(max-width: 900px) 100vw, 50vw"
                          priority={idx < 2}
                          className="static-img w-full h-full object-cover"
                        />
                        {/* Vídeo al pasar el ratón: solo se descarga al hacer hover */}
                        {project.img.video && (
                          <video
                            src={project.img.video}
                            preload="none"
                            className="video-preview gif-img w-full h-full object-cover absolute top-0 left-0 opacity-0"
                            muted
                            loop
                            playsInline
                            style={{ display: "none" }}
                          />
                        )}
                      </div>
                    </Link>
                    <div className="project-info">
                      <div className="project-name">{project.name}</div>
                      <div className="project-category">
                        {Array.isArray(project.category) 
                          ? project.category.join(" • ") 
                          : project.category}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
          <Footer inverted />
        </div>
      </ReactLenis>
    </>
  );
};

export default Transition(Projects);
