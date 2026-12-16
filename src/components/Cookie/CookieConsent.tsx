import React, { useState, useEffect } from 'react';
import { useCookies } from 'react-cookie';
import { useTexts } from '../../context/content-context';
import './CookieConsent.css';

const CookieConsent = () => {
  const langObj = useTexts("cookieBanner");
  const [cookies, setCookie] = useCookies(["cookieConsent", "cookiePreferences"]);
  const [showPersonalize, setShowPersonalize] = useState(false);
  const [preferences, setPreferences] = useState({
    essential: true, // Always true, cannot be disabled
    analytics: false,
    marketing: false,
  });

  // Load saved preferences
  useEffect(() => {
    if (cookies.cookiePreferences) {
      try {
        const saved = JSON.parse(cookies.cookiePreferences);
        setPreferences(prev => ({ ...prev, ...saved }));
      } catch (e) {
        // Silently handle parsing errors
      }
    }
  }, [cookies.cookiePreferences]);

  // Handle mouse enter/leave to disable custom cursor when hovering over panel
  const handleMouseEnter = () => {
    document.body.classList.add('cookie-consent-open');
  };

  const handleMouseLeave = () => {
    document.body.classList.remove('cookie-consent-open');
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      document.body.classList.remove('cookie-consent-open');
    };
  }, []);

  const acceptAll = () => {
    const allAccepted = {
      essential: true,
      analytics: true,
      marketing: true,
    };
    setCookie("cookieConsent", "accepted", { path: "/", maxAge: 31536000 });
    setCookie("cookiePreferences", JSON.stringify(allAccepted), { path: "/", maxAge: 31536000 });
  };

  const denyAll = () => {
    const onlyEssential = {
      essential: true,
      analytics: false,
      marketing: false,
    };
    setCookie("cookieConsent", "denied", { path: "/", maxAge: 31536000 });
    setCookie("cookiePreferences", JSON.stringify(onlyEssential), { path: "/", maxAge: 31536000 });
  };

  const savePreferences = () => {
    setCookie("cookieConsent", "custom", { path: "/", maxAge: 31536000 });
    setCookie("cookiePreferences", JSON.stringify(preferences), { path: "/", maxAge: 31536000 });
    setShowPersonalize(false);
  };

  const togglePreference = (key) => {
    if (key === 'essential') return; // Essential cookies cannot be disabled
    setPreferences(prev => ({ ...prev, [key]: !prev[key] }));
  };

  if (cookies.cookieConsent) {
    return null;
  }

  return (
    <div 
      className="cookie-consent"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="cookie-consent-content">
        <p>
          {langObj.mainText}{" "}
          <a href={"/cookies"}>{langObj.readMore}</a>
        </p>
        {!showPersonalize ? (
          <div className="cookie-consent-buttons">
            <button className="cookie-btn-secondary" onClick={denyAll}>
              {langObj.denyAll}
            </button>
            <button className="cookie-btn-secondary" onClick={() => setShowPersonalize(true)}>
              {langObj.personalize}
            </button>
            <button className="cookie-btn-primary" onClick={acceptAll}>
              {langObj.acceptAll}
            </button>
          </div>
        ) : (
          <div className="cookie-personalize-panel">
            <div className="cookie-categories">
              <div className="cookie-category">
                <div className="cookie-category-header">
                  <span className="cookie-category-title">{langObj.essentialCookies}</span>
                  <label className="cookie-toggle">
                    <input
                      type="checkbox"
                      checked={preferences.essential}
                      disabled
                      readOnly
                    />
                    <span className="cookie-slider"></span>
                  </label>
                </div>
                <p className="cookie-category-desc">
                  {langObj.essentialDesc}
                </p>
              </div>

              <div className="cookie-category">
                <div className="cookie-category-header">
                  <span className="cookie-category-title">{langObj.analyticsCookies}</span>
                  <label className="cookie-toggle">
                    <input
                      type="checkbox"
                      checked={preferences.analytics}
                      onChange={() => togglePreference('analytics')}
                    />
                    <span className="cookie-slider"></span>
                  </label>
                </div>
                <p className="cookie-category-desc">
                  {langObj.analyticsDesc}
                </p>
              </div>

              <div className="cookie-category">
                <div className="cookie-category-header">
                  <span className="cookie-category-title">{langObj.marketingCookies}</span>
                  <label className="cookie-toggle">
                    <input
                      type="checkbox"
                      checked={preferences.marketing}
                      onChange={() => togglePreference('marketing')}
                    />
                    <span className="cookie-slider"></span>
                  </label>
                </div>
                <p className="cookie-category-desc">
                  {langObj.marketingDesc}
                </p>
              </div>
            </div>

            <div className="cookie-personalize-actions">
              <button className="cookie-btn-secondary" onClick={() => setShowPersonalize(false)}>
                {langObj.cancel}
              </button>
              <button className="cookie-btn-primary" onClick={savePreferences}>
                {langObj.savePreferences}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CookieConsent;