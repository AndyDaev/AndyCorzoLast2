import React, { useContext } from "react";
import "./Footer.css";
import { Link } from "react-router-dom";
import { LanguageContext } from "../../context/LanguageContext";
import { useContent } from "../../context/content-context";

const ES = {
  primary: "Trabajemos juntos",
  secondary: "De diseño a otras especialidades — Estoy siempre dispuesto a colaborar. Contactame cuando quieras.",
  header: "Háblame",
  message: "Ponte en contacto conmigo",
  footerHome: "Inicio",
  footerWork: "Trabajos",
  footerAbout: "Sobre mí",
  footerContact: "Contacto",
  footerLegal:"Legal",
  footerFAQ: "Preguntas frecuentes",
  footerHeader: "Andy",
  footerFooter: "Corzo",
  footerCopyright: `© ${new Date().getFullYear()} Andy Corzo`,
  footerCreated: "Creado por AndyCorzo"
};

const EN = {
  primary: "Let's work together",
  secondary: "From design to other realms — I'm always open to creative collaborations. Feel free to reach out anytime.",
  header: "Start a Conversation",
  message: "Get in Touch",
  footerHome: "Home",
  footerWork: "Work",
  footerAbout: "About",
  footerContact: "Contact",
  footerFAQ: "FAQ",
  footerHeader: "Andy",
  footerFooter: "Corzo",
  footerCopyright: `© ${new Date().getFullYear()} Andy Corzo`,
  footerCreated: "Created by AndyCorzo"
};

const miniFooterLinks = [
  {
    key: "cookies",
    path: "/cookies",
    labelES: "Cookies",
    labelEN: "Cookies"
  },
  {
    key: "legal",
    path: "/legal",
    labelES: "Aviso Legal",
    labelEN: "Legal Advice"
  },
  {
    key: "privacy",
    path: "/privacy",
    labelES: "Privacidad",
    labelEN: "Privacy"
  }
];

const Footer = ({ inverted = false }) => {
  const { language } = useContext(LanguageContext);
  const langObj = language === "EN" ? EN : ES;
  const { email } = useContent().settings;

  return (
    <>
      <div className={`footer${inverted ? ' inverted' : ''}`}>
        <div className="footer-row">
          <div className="footer-contact">
            <h3 className="primary">
              {langObj.primary} <br />
              <a href={`mailto:${email}`} data-umami-event="email_click" style={{ color: "inherit" }}>
                {email}
              </a>
            </h3>

            <p className="secondary">
              {langObj.secondary}
            </p>

            <Link to="/contact" className="btn">
              {langObj.message}
            </Link>
          </div>

          <div className="footer-nav">
            <Link to="/" className="footer-nav-item">
              <span>{langObj.footerHome}</span>
              <span>&#8594;</span>
            </Link>

            <Link to="/work" className="footer-nav-item">
              <span>{langObj.footerWork}</span>
              <span>&#8594;</span>
            </Link>

            <Link to="/about" className="footer-nav-item">
              <span>{langObj.footerAbout}</span>
              <span>&#8594;</span>
            </Link>

            <Link to="/contact" className="footer-nav-item">
              <span>{langObj.footerContact}</span>
              <span>&#8594;</span>
            </Link>

          </div>
        </div>
        <div className="footer-row">
          <div className="footer-header">
            <h1>{langObj.footerHeader}</h1>
            <h1>{langObj.footerFooter}</h1>
          </div>

          <div className="footer-copyright-line">
            <p className="primary sm">{langObj.footerCopyright}</p>
            <p className="primary sm">{langObj.footerCreated}</p>
          </div>
        </div>
      </div>
      <div className={`mini-footer${inverted ? ' inverted' : ''}`}>
        {miniFooterLinks.map(link => (
          <Link key={link.key} to={link.path} className="mini-footer-link">
            {language === "EN" ? link.labelEN : link.labelES}
          </Link>
        ))}
      </div>
    </>
  );
};

export default Footer;
