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
import { useContent, useTexts } from "../../context/content-context";

const SOCIAL_ICONS = [
  [/instagram/i, "📸"],
  [/linkedin/i, "💼"],
  [/(^x$|twitter|x\.com)/i, "𝕏"],
  [/behance/i, "🎨"],
  [/tiktok/i, "🎵"],
  [/youtube|vimeo/i, "▶️"],
];
const socialIcon = (name = "", url = "") => SOCIAL_ICONS.find(([re]) => re.test(name) || re.test(url))?.[1] || "🔗";

const About = () => {
  const { language } = useContext(LanguageContext);
  const t = useTexts("about");
  const paragraphs = (t.body || "").split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);

  const socialLinks = (useContent().settings.socials || []).map((s) => ({ ...s, icon: socialIcon(s.name, s.url) }));

  return (
    <>
      <Seo title={t.seoTitle} description={t.seoDescription} path="/about" />
      <ReactLenis root className="bg-white">
        <div className="page about mt-4">
          <section className="about-single">
            <div className="about-single-content">
              <div className="about-single-image">
                <SmartImage
                  src={t.photo}
                  alt={t.photoAlt}
                  width={900}
                  sizes="(max-width: 900px) 100vw, 40vw"
                  priority
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="about-single-text text-transform: none">
                <AnimatedCopy animateOnScroll={true} tag="h1" className="about-title mt-4">
                  {t.greeting}
                </AnimatedCopy>
                {paragraphs.map((paragraph, i) => (
                  <AnimatedCopy key={`${language}-${i}`} animateOnScroll={true} tag="h3">
                    {paragraph}
                  </AnimatedCopy>
                ))}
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
