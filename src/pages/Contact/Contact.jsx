import React, { useContext } from "react";
import "./Contact.css";

import ContactForm from "../../components/ContactForm/ContactForm";
import Footer from "../../components/Footer/Footer";

import ReactLenis from "lenis/react";

import Transition from "../../components/Transition/Transition";
import { LanguageContext } from "../../context/LanguageContext";
import Seo from "../../components/Seo/Seo";

const ES = {
  title: "Contacto",
  subtitle: "Ponte en contacto conmigo"
};

const EN = {
  title: "Contact",
  subtitle: "Get in touch with me"
};

const Contact = () => {
  const { language } = useContext(LanguageContext);
  const langObj = language === "EN" ? EN : ES;

  return (
    <ReactLenis root>
      <Seo
        title={language === "EN" ? "Contact | Andy Corzo" : "Contacto | Andy Corzo"}
        description={
          language === "EN"
            ? "Tell me about your project: branding, web or motion graphics. I'll reply with a tailored quote."
            : "Cuéntame tu proyecto de diseño de marca, web o motion graphics y te responderé con un presupuesto a medida."
        }
        path="/contact"
      />
      <div className="page contact">
        <h1>{langObj.title}</h1>
        <h2>{langObj.subtitle}</h2>
        <ContactForm />
        <Footer />
      </div>
    </ReactLenis>
  );
};

export default Transition(Contact);
