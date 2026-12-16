import React from "react";
import "./FAQ.css";

import FAQContainer from "../../components/FAQContainer/FAQContainer";
import ContactForm from "../../components/ContactForm/ContactForm";
import Footer from "../../components/Footer/Footer";

import ReactLenis from "lenis/react";

import Transition from "../../components/Transition/Transition";
import Seo from "../../components/Seo/Seo";
import { useTexts } from "../../context/content-context";

const FAQ = () => {
  const t = useTexts("faqPage");
  return (
    <ReactLenis root>
      <Seo title={t.seoTitle} description={t.seoDescription} path="/faq" />
      <div className="page faq">
        <FAQContainer />
        <ContactForm />
        <Footer />
      </div>
    </ReactLenis>
  );
};

export default Transition(FAQ);
