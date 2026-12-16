import React, { useContext } from "react";
import "./About.css";
import AnimatedCopy from "../../components/AnimatedCopy/AnimatedCopy";
import ContactForm from "../../components/ContactForm/ContactForm";
import Footer from "../../components/Footer/Footer";
import ReactLenis from "lenis/react";
import Transition from "../../components/Transition/Transition";
import SmartImage from "../../components/SmartImage/SmartImage";
import { LanguageContext } from "../../context/LanguageContext";
import Seo from "../../components/Seo/Seo";
import { useContent } from "../../context/content-context";

const SOCIAL_ICONS = [
  [/instagram/i, "📸"],
  [/linkedin/i, "💼"],
  [/(^x$|twitter|x\.com)/i, "𝕏"],
  [/behance/i, "🎨"],
  [/tiktok/i, "🎵"],
  [/youtube|vimeo/i, "▶️"],
];
const socialIcon = (name = "", url = "") => SOCIAL_ICONS.find(([re]) => re.test(name) || re.test(url))?.[1] || "🔗";

const ES = {
  animatedCopy: "Holaa!!",
  title: "Sobre mí",
  description: "Soy Andy Corzo, diseñador gráfico apasionado por la tecnología, el arte y la música. Actualmente soy Vicepresidente y responsable de Imagen Corporativa en la Asociación Cultural Altavoz de Gijón, Asturias. Desde allí impulsamos proyectos artísticos como obras teatrales, talleres de pintura y actividades de juegos de mesa, promoviendo la creatividad y la participación cultural.",
  description2: "Lo que más disfruto de mi profesión es ver cómo una idea visual puede emocionar, conectar y hacer que el público o el cliente se sientan reflejados en ella. Diseñar para el mundo del arte es mi forma de contar historias que inspiran y dejan huella.",
  description3: "Cada proyecto es un nuevo desafío y una nueva oportunidad para crear algo significativo. Si conmueve a alguien, incluso por un segundo ha cumplido su trabajo.",
};

const EN = {
  animatedCopy: "Hii!",
  title: "About me",
  description: "I’m Andy Corzo, a graphic designer passionate about technology, art, and music. I currently serve as Vice President and Head of Corporate Image at Asociación Cultural Altavoz in Gijón, Asturias. There, we promote artistic projects such as theater productions, painting workshops, and board game activities, fostering creativity and cultural engagement.",
  description2: "What I love most about my profession is seeing how a visual idea can move people, connect with them, and make them feel represented. Designing for the world of art is my way of telling stories that inspire and leave a lasting impression.",
  description3: "Each project is a new collaboration, a new challenge, and a new chance to create something meaningful. If it moves someone, even for a second — it's done its job.",
};

const About = () => {
  const { language } = useContext(LanguageContext);
  const langObj = language === "EN" ? EN : ES;

  const socialLinks = (useContent().settings.socials || []).map((s) => ({ ...s, icon: socialIcon(s.name, s.url) }));

  return (
    <>
      <Seo title={language === 'EN' ? 'About me | Andy Corzo' : 'Sobre mí | Andy Corzo'} description={language === 'EN' ? 'Andy Corzo, graphic and creative designer based in Gijón, Asturias. Branding, visual identity and motion graphics.' : 'Andy Corzo, diseñador gráfico y creativo en Gijón, Asturias. Diseño de marca, identidad visual y motion graphics.'} path="/about" />
      <ReactLenis root className="bg-white">
        <div className="page about mt-4">
          <section className="about-single">
            <div className="about-single-content">
              <div className="about-single-image">
                <SmartImage
                  src="https://ik.imagekit.io/andycorzowork/About/Foto_Andy.jpg?updatedAt=1747152753220"
                  alt={language === "EN" ? "Portrait of Andy Corzo, graphic designer" : "Retrato de Andy Corzo, diseñador gráfico"}
                  width={900}
                  sizes="(max-width: 900px) 100vw, 40vw"
                  priority
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="about-single-text text-transform: none">
                <AnimatedCopy animateOnScroll={true} tag="h1" className="about-title mt-4">
                  {langObj.animatedCopy}
                </AnimatedCopy>
                <AnimatedCopy animateOnScroll={true} tag="h3">
                  {langObj.description}
                </AnimatedCopy>
                <AnimatedCopy animateOnScroll={true} tag="h3">
                  {langObj.description2}
                </AnimatedCopy>
                <AnimatedCopy animateOnScroll={true} tag="h3">
                  {langObj.description3}
                </AnimatedCopy>
                <div className="social-links-container">
                  {socialLinks.map((link, index) => (
                    <a
                      key={index}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-link-card"
                      data-umami-event="red_social_click"
                      data-umami-event-red={(link.name || "").toLowerCase()}
                    >
                      <span className="social-icon">{link.icon}</span>
                      <span className="social-name">{link.name}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </section>
          <ContactForm />
          <Footer />
        </div>
      </ReactLenis>
    </>
  );
};

export default Transition(About);
