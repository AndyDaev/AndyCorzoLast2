import React from "react";
import "./Footer.css";
import { Link } from "react-router-dom";
import { useContent, useTexts } from "../../context/content-context";

const miniFooterLinks = [
  { key: "cookies", path: "/cookies" },
  { key: "legal", path: "/legal" },
  { key: "privacy", path: "/privacy" },
];

const Footer = ({ inverted = false }) => {
  const t = useTexts("footer");
  const { email } = useContent().settings;

  return (
    <>
      <div className={`footer${inverted ? ' inverted' : ''}`}>
        <div className="footer-row">
          <div className="footer-contact">
            <h3 className="primary">
              {t.primary} <br />
              <a href={`mailto:${email}`} data-umami-event="email_click" style={{ color: "inherit" }}>
                {email}
              </a>
            </h3>

            <p className="secondary">
              {t.secondary}
            </p>

            <Link to="/contact" className="btn">
              {t.button}
            </Link>
          </div>

          <div className="footer-nav">
            <Link to="/" className="footer-nav-item">
              <span>{t.home}</span>
              <span>&#8594;</span>
            </Link>

            <Link to="/work" className="footer-nav-item">
              <span>{t.work}</span>
              <span>&#8594;</span>
            </Link>

            <Link to="/about" className="footer-nav-item">
              <span>{t.about}</span>
              <span>&#8594;</span>
            </Link>

            <Link to="/contact" className="footer-nav-item">
              <span>{t.contact}</span>
              <span>&#8594;</span>
            </Link>

          </div>
        </div>
        <div className="footer-row">
          <div className="footer-header">
            <h1>{t.nameLine1}</h1>
            <h1>{t.nameLine2}</h1>
          </div>

          <div className="footer-copyright-line">
            <p className="primary sm">© {new Date().getFullYear()} Andy Corzo</p>
            <p className="primary sm">{t.credit}</p>
          </div>
        </div>
      </div>
      <div className={`mini-footer${inverted ? ' inverted' : ''}`}>
        {miniFooterLinks.map(link => (
          <Link key={link.key} to={link.path} className="mini-footer-link">
            {t[link.key]}
          </Link>
        ))}
      </div>
    </>
  );
};

export default Footer;
