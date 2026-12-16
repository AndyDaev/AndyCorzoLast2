import React, { useEffect, useRef, useState, useContext } from "react";
import { Link } from "react-router-dom";
import "./Home.css";
import AnimatedCopy from "../../components/AnimatedCopy/AnimatedCopy";
import ContactForm from "../../components/ContactForm/ContactForm";
import Reviews from "../../components/Reviews/Reviews";
import Footer from "../../components/Footer/Footer";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ReactLenis from "lenis/react";
import { useLenis } from "lenis/react";
import Transition from "../../components/Transition/Transition";
import Trail from "../../components/Trail/Trail";
import SmartImage from "../../components/SmartImage/SmartImage";
import Seo from "../../components/Seo/Seo";
import { LanguageContext } from "../../context/LanguageContext";
import { useContent } from "../../context/content-context";
import { pick, projectPath, toLang } from "../../lib/content";

gsap.registerPlugin(ScrollTrigger);

const ES = {
  projects: "Mis proyectos",
  seeMore: "Ver más",
};

const EN = {
  projects: "My Projects",
  seeMore: "See more",
};

const Home = () => {
  const stickyTitlesRef = useRef(null);
  const titlesRef = useRef([]);
  const stickyWorkHeaderRef = useRef(null);
  const homeWorkRef = useRef(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const lenis = useLenis();
  const { language } = useContext(LanguageContext);
  const langObj = language === "EN" ? EN : ES;
  const lang = toLang(language);
  const { projects: workItems, settings, testimonials = [] } = useContent();
  const reviews = testimonials.map((r) => ({ copy: pick(r.copy, lang), author: r.role ? `${r.author}, ${r.role}` : r.author, image: r.image }));


  useEffect(() => {
    const handleResize = () => {
      ScrollTrigger.refresh();
    };

    window.addEventListener("resize", handleResize);

    const stickySection = stickyTitlesRef.current;
    const titles = titlesRef.current.filter(Boolean);

    const pinTrigger = ScrollTrigger.create({
      trigger: stickySection,
      start: "top top",
      end: `+=${window.innerHeight * 2}`,
      pin: true,
      pinSpacing: true,
    });

    const masterTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: stickySection,
        start: "top top",
        end: `+=${window.innerHeight * 2}`,
        scrub: 0.5,
      },
    });

    if (titles.length >= 3) {
      gsap.set(titles[0], { opacity: 1, scale: 1 });
      gsap.set(titles[1], { opacity: 0, scale: 0.75 });
      gsap.set(titles[2], { opacity: 0, scale: 0.75 });

      masterTimeline
        .to(
          titles[0],
          {
            opacity: 0,
            scale: 0.75,
            duration: 0.3,
            ease: "power2.out",
          },
          1
        )
        .to(
          titles[1],
          {
            opacity: 1,
            scale: 1,
            duration: 0.3,
            ease: "power2.in",
          },
          1.25
        )
        .to(
          titles[1],
          {
            opacity: 0,
            scale: 0.75,
            duration: 0.3,
            ease: "power2.out",
          },
          2.5
        )
        .to(
          titles[2],
          {
            opacity: 1,
            scale: 1,
            duration: 0.3,
            ease: "power2.in",
          },
          2.75
        );
    }

    const workHeaderSection = stickyWorkHeaderRef.current;
    const homeWorkSection = homeWorkRef.current;

    if (workHeaderSection && homeWorkSection) {
      ScrollTrigger.create({
        trigger: workHeaderSection,
        start: "top top",
        endTrigger: homeWorkSection,
        end: "bottom bottom",
        pin: true,
        pinSpacing: false,
        fastScrollEnd: true,
        preventOverlaps: true,
        anticipatePin: 1,
        scrub: false
      });
      
      gsap.set(workHeaderSection, { 
        zIndex: 1
      });
      
      gsap.set(homeWorkSection, { 
        position: "relative",
        zIndex: 10
      });
    }

    return () => {
      if (pinTrigger) pinTrigger.kill();
      if (masterTimeline.scrollTrigger) {
        masterTimeline.scrollTrigger.kill();
      }
      masterTimeline.kill();
      
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setShowScrollTop(scrollY > 800);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    lenis?.scrollTo(0, {
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
    });
  };

  return (
    <>
      <Seo path="/" />
      <ReactLenis root>
        <div className="page home bg-white">
          <section className="hero bg-[#121212]">
            <div className="hero-img"></div>
            {settings?.available && (
              <p className="hero-availability">
                <span className="hero-availability-dot" aria-hidden="true"></span>
                {pick(settings.availableText, lang)}
              </p>
            )}
            <div className="hero-header">
              <AnimatedCopy tag="h1" animateOnScroll={false} delay={0.7}>
                Andy
              </AnimatedCopy>
              <AnimatedCopy tag="h1" animateOnScroll={false} delay={0.8}>
                Corzo
              </AnimatedCopy>
            </div>
            <Trail />
          </section>

          <section ref={stickyWorkHeaderRef} className="sticky-work-header">
            <AnimatedCopy tag="h1" animateOnScroll="true">
              {langObj.projects}
            </AnimatedCopy>
          </section>

          <section ref={homeWorkRef} className="home-work">
            {/* Top bar aligned with grid */}
            <div className="home-work-bar">
              <Link to="/work" className="btn" data-umami-event="cta_ver_mas_home">
                {langObj.seeMore}
              </Link>
            </div>
            {/* Projects Grid */}
            <div className="home-work-grid">
              {workItems.map((work, index) => (
                <Link
                  to={projectPath(work)}
                  key={work.slug}
                  className="home-work-item"
                  data-umami-event="proyecto_click"
                  data-umami-event-project={work.slug}
                  data-umami-event-from="home"
                >
                  <p className="primary sm">{`${String(index + 1).padStart(2, "0")} - ${String(workItems.length).padStart(2, "0")}`}</p>
                  <div className="work-item-img">
                    <SmartImage
                      src={work.cardImage}
                      alt={pick(work.title, lang)}
                      width={1000}
                      sizes="(max-width: 900px) 100vw, 50vw"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="font-bold text-lg">{pick(work.title, lang)}</div>
                  <div className="projects-text">{pick(work.categories, lang).join(" • ")}</div>
                </Link>
              ))}
            </div>
          </section>


          <section className="home-services" aria-labelledby="services-title">
            <div className="home-services-header">
              <h4 id="services-title">{pick(settings?.servicesTitle, lang)}</h4>
              <Link to="/contact" className="btn" data-umami-event="cta_presupuesto_servicios">
                {pick(settings?.servicesCta, lang)}
              </Link>
            </div>
            <div className="hobbies">
              {(settings?.services || []).map((service, i) => (
                <div className="hobby" key={i}>
                  <div className="hobby-content">
                    <AnimatedCopy tag="h4" animateOnScroll={true}>
                      {pick(service.title, lang)}
                    </AnimatedCopy>
                    {pick(service.description, lang) && <p className="hobby-description">{pick(service.description, lang)}</p>}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <Reviews reviews={reviews} />

          <ContactForm />
          <Footer />

          <button 
            onClick={scrollToTop}
            className={`scroll-to-top ${showScrollTop ? 'visible' : ''}`}
            aria-label="Scroll to top"
          >
            <svg 
              width="24" 
              height="24" 
              viewBox="0 0 24 24" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path 
                d="M12 20V4M5 11L12 4L19 11" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </ReactLenis>
    </>
  );
};

const HomeWithTransition = Transition(Home);
export default HomeWithTransition;