import React, { useState, useRef, useEffect, useContext } from "react";
import { LanguageContext } from "../../context/LanguageContext";
import { useContent, useTexts } from "../../context/content-context";
import { pick, toLang } from "../../lib/content";
import "./FAQContainer.css";
import AnimatedCopy from "../AnimatedCopy/AnimatedCopy.jsx";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";

const FAQContainer = ({ title = true, fullWidth = false }) => {
  const [activeIndices, setActiveIndices] = useState([]);
  const iconRefs = useRef([]);
  const contentRefs = useRef([]);
  const faqItemsRef = useRef([]);
  const { language } = useContext(LanguageContext);
  const lang = toLang(language);
  const faqItems = useContent().faqs || [];
  const t = useTexts("faqPage");

  useEffect(() => {
    iconRefs.current = iconRefs.current.slice(0, faqItems.length);
    contentRefs.current = contentRefs.current.slice(0, faqItems.length);
    faqItemsRef.current = faqItemsRef.current.slice(0, faqItems.length);

    gsap.fromTo(
      faqItemsRef.current,
      {
        opacity: 0,
        y: 20,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: "power2.out",
        stagger: 0.1,
        delay: 1.25,
      }
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggleFAQ = (index) => {
    if (activeIndices.includes(index)) {
      gsap.to(iconRefs.current[index], {
        rotation: 0,
        duration: 0.3,
        ease: "power2.out",
      });

      gsap.to(contentRefs.current[index], {
        height: 0,
        opacity: 0,
        duration: 0.4,
        ease: "power2.out",
        paddingTop: 0,
        paddingBottom: 0,
      });

      setActiveIndices(activeIndices.filter((i) => i !== index));
    } else {
      gsap.to(iconRefs.current[index], {
        rotation: 90,
        duration: 0.3,
        ease: "power2.out",
      });

      const contentHeight = contentRefs.current[index].scrollHeight;

      gsap.to(contentRefs.current[index], {
        height: contentHeight + 24,
        opacity: 1,
        duration: 0.5,
        ease: "power2.out",
        paddingTop: "0.5em",
        paddingBottom: "0.5em",
      });

      setActiveIndices([...activeIndices, index]);
    }
  };

  return (
    <div className="faq-container">
      <div className={`faq-wrapper ${fullWidth ? "full-width" : "contained"}`}>
        {title && (
          <div className="faq-title">
            <AnimatedCopy tag="h2" animateOnScroll={false} delay={1}>
              {t.title.split("\n").map((line, i) => (
                <React.Fragment key={i}>
                  {i > 0 && <br />}
                  {line}
                </React.Fragment>
              ))}
            </AnimatedCopy>
          </div>
        )}

        <div className="faq-items">
          {faqItems.map((item, index) => (
            <div
              key={index}
              className="faq-item"
              ref={(el) => (faqItemsRef.current[index] = el)}
            >
              <div className="faq-question" onClick={() => toggleFAQ(index)}>
                <h3>{pick(item.question, lang)}</h3>
                <span
                  className="faq-icon"
                  ref={(el) => (iconRefs.current[index] = el)}
                >
                  <ArrowRight size={20} />
                </span>
              </div>
              <div
                className="faq-answer"
                ref={(el) => (contentRefs.current[index] = el)}
                style={{ height: 0, opacity: 0, overflow: "hidden" }}
              >
                <p>{pick(item.answer, lang)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQContainer;
