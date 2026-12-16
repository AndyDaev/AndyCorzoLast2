import React from "react";
import "./Contact.css";

import ContactForm from "../../components/ContactForm/ContactForm";
import Footer from "../../components/Footer/Footer";

import ReactLenis from "lenis/react";

import Transition from "../../components/Transition/Transition";
import Seo from "../../components/Seo/Seo";
import { useTexts } from "../../context/content-context";

const Contact = () => {
  const t = useTexts("contact");

  return (
    <ReactLenis root>
      <Seo title={t.seoTitle} description={t.seoDescription} path="/contact" />
      <div className="page contact">
        <h1>{t.title}</h1>
        <h2>{t.subtitle}</h2>
        <ContactForm />
        <Footer />
      </div>
    </ReactLenis>
  );
};

export default Transition(Contact);
