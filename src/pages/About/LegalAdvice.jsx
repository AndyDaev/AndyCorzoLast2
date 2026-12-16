import React, { useContext } from "react";
import AnimatedCopy from "../../components/AnimatedCopy/AnimatedCopy";
import Footer from "../../components/Footer/Footer";
import ReactLenis from "lenis/react";
import Transition from "../../components/Transition/Transition";
import "./Cookies.css";
import { LanguageContext } from "../../context/LanguageContext";
import Seo from "../../components/Seo/Seo";
import { useTexts } from "../../context/content-context";

const LegalAdvice = () => {
  const { language } = useContext(LanguageContext);
  const t = useTexts("legalNotice");

  return (
    <ReactLenis root className="bg-white" key={language}>
      <Seo title={`${t.title} | Andy Corzo`} description={t.seoDescription} path="/legal" />
      <div className="page about mt-4">
        <div className="cookies-policy-container">
          <AnimatedCopy animateOnScroll={true} tag="h1" className="about-title mt-4">
            {t.title}
          </AnimatedCopy>
          <div className="cookies-policy-content" dangerouslySetInnerHTML={{ __html: t.body }} />
        </div>
        <Footer />
      </div>
    </ReactLenis>
  );
};

export default Transition(LegalAdvice); 
