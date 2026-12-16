import React from "react";
import "./FAQ.css";

import FAQContainer from "../../components/FAQContainer/FAQContainer";
import ContactForm from "../../components/ContactForm/ContactForm";
import Footer from "../../components/Footer/Footer";

import ReactLenis from "lenis/react";

import Transition from "../../components/Transition/Transition";
import Seo from "../../components/Seo/Seo";
import { useContext } from "react";
import { LanguageContext } from "../../context/LanguageContext";

const FAQ = () => {
  const { language } = useContext(LanguageContext);
  const en = language === "EN";
  return (
    <ReactLenis root>
      <Seo
        title={en ? "FAQ | Andy Corzo" : "Preguntas frecuentes | Andy Corzo"}
        description={
          en
            ? "How I work, services, timelines and quotes for branding, web and motion graphics projects."
            : "Cómo trabajo, servicios, plazos y presupuestos para proyectos de diseño de marca, web y motion graphics."
        }
        path="/faq"
      />
      <div className="page faq">
        <FAQContainer />
        <ContactForm />
        <Footer />
      </div>
    </ReactLenis>
  );
};

export default Transition(FAQ);
