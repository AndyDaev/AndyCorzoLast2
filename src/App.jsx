import "./App.css";
import { Routes, Route, useLocation, useParams, Navigate } from "react-router-dom";
import { useState, useEffect, Suspense, lazy } from "react";
import { AnimatePresence } from "framer-motion";
import { HelmetProvider } from "react-helmet-async";
import { useCookies } from "react-cookie";
import Home from "./pages/Home/Home";
import CustomCursor from "./components/CustomCursor/CustomCursor";
import Navbar from "./components/navbar/Navbar";
import CookieConsent from "./components/Cookie/CookieConsent";
import { LanguageProvider } from "./context/LanguageContext";
import ContentProvider from "./context/ContentProvider";
import { useContent, useContentReady } from "./context/content-context";
import { trail } from "./utils/trail";

// Páginas que se cargan bajo demanda (solo Home va en la carga inicial).
const importAbout = () => import("./pages/About/About");
const importWork = () => import("./pages/Work/Projects");
const importProject = () => import("./pages/Project/ProjectPage");
const importContact = () => import("./pages/Contact/Contact");
const importFAQ = () => import("./pages/FAQ/FAQ");
const importCookies = () => import("./pages/About/Cookies");
const importLegalAdvice = () => import("./pages/About/LegalAdvice");
const importPrivacy = () => import("./pages/About/Privacy");
const importNotFound = () => import("./pages/NotFound");

const About = lazy(importAbout);
const Work = lazy(importWork);
const ProjectPage = lazy(importProject);
const Contact = lazy(importContact);
const FAQ = lazy(importFAQ);
const Cookies = lazy(importCookies);
const LegalAdvice = lazy(importLegalAdvice);
const Privacy = lazy(importPrivacy);
const NotFound = lazy(importNotFound);

// Cubre la pantalla (mismo naranja que los bloques de la transición) mientras se descarga
// el código de una página nueva, para que no haya saltos ni parpadeos entre páginas.
const RouteCover = () => (
  <div
    style={{
      position: "fixed",
      inset: 0,
      background: "rgba(255, 68, 0, 1)",
      zIndex: 10000000,
      pointerEvents: "none",
    }}
  />
);

const withCover = (element) => <Suspense fallback={<RouteCover />}>{element}</Suspense>;

// Precarga en segundo plano el código de todas las páginas cuando el navegador está libre.
const prefetchPages = () => {
  [importAbout, importWork, importProject, importContact, importFAQ, importCookies, importLegalAdvice, importPrivacy, importNotFound].forEach(
    (load) => load().catch(() => {})
  );
};

// Pantalla de carga inicial: espera a las imágenes del trail y al contenido (mínimo 1 s).
const MIN_PRELOADER_MS = 1000;

const Preloader = ({ onLoaded }) => {
  const [progress, setProgress] = useState(0);
  const [imagesDone, setImagesDone] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const contentReady = useContentReady();

  useEffect(() => {
    const sources = trail.map((item) => item.src);
    const total = sources.length;
    let count = 0;
    const startTime = Date.now();

    const onOne = () => {
      count += 1;
      setProgress(Math.floor((count / total) * 100));
      if (count === total) {
        const wait = Math.max(0, MIN_PRELOADER_MS - (Date.now() - startTime));
        setTimeout(() => setImagesDone(true), wait);
      }
    };

    sources.forEach((src) => {
      const img = new Image();
      img.onload = onOne;
      img.onerror = onOne;
      img.src = src;
    });
  }, []);

  useEffect(() => {
    if (imagesDone && contentReady && !loaded) {
      setLoaded(true);
      onLoaded();
    }
  }, [imagesDone, contentReady, loaded, onLoaded]);

  return (
    <div className={`preloader ${loaded ? "fade-out" : ""}`}>
      <div className="preloader-content">
        <div className="loader-text">Andy Corzo</div>
        <div className="progress-bar">
          <div className="progress-inner" style={{ width: `${progress}%` }}></div>
        </div>
        <div className="loading-text">{progress}%</div>
      </div>
    </div>
  );
};

// /project/:slug. Los enlaces antiguos con número (/project/2) redirigen a su slug.
const ProjectRoute = () => {
  const { slug } = useParams();
  const { projects } = useContent();

  if (/^\d+$/.test(slug)) {
    const legacy = projects.find((p) => p.legacyId === Number(slug));
    return <Navigate to={legacy ? `/project/${legacy.slug}` : "/work"} replace />;
  }
  if (!projects.some((p) => p.slug === slug)) {
    return <Navigate to="/work" replace />;
  }
  return withCover(<ProjectPage />);
};

const App = () => {
  const location = useLocation();
  const [isLoading, setIsLoading] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [cookies] = useCookies(["cookieConsent"]);

  useEffect(() => {
    const evaluatePointerCapabilities = () => {
      const hasCoarsePointer = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
      const lacksHover = window.matchMedia && window.matchMedia("(hover: none)").matches;
      setIsMobile(hasCoarsePointer || lacksHover);
    };
    evaluatePointerCapabilities();
    window.addEventListener("resize", evaluatePointerCapabilities);
    return () => window.removeEventListener("resize", evaluatePointerCapabilities);
  }, []);

  useEffect(() => {
    if (isLoading) return undefined;
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(prefetchPages, { timeout: 3000 });
      return () => window.cancelIdleCallback(id);
    }
    const t = setTimeout(prefetchPages, 1500);
    return () => clearTimeout(t);
  }, [isLoading]);

  return (
    <HelmetProvider>
      <LanguageProvider>
        <ContentProvider>
          {isLoading ? (
            <Preloader onLoaded={() => setIsLoading(false)} />
          ) : (
            <>
              {!isMobile && <CustomCursor />}
              <Navbar />
              {/* El scroll vuelve arriba justo cuando la página vieja termina de salir:
                  en ese instante la pantalla está tapada por los bloques y la nueva aún no se ha montado. */}
              <AnimatePresence mode="wait" initial={false} onExitComplete={() => window.scrollTo(0, 0)}>
                <Routes location={location} key={location.pathname}>
                  <Route path="/" element={<Home />} />
                  <Route path="/about" element={withCover(<About />)} />
                  <Route path="/contact" element={withCover(<Contact />)} />
                  <Route path="/faq" element={withCover(<FAQ />)} />
                  <Route path="/work" element={withCover(<Work />)} />
                  <Route path="/project/:slug" element={<ProjectRoute />} />
                  <Route path="/cookies" element={withCover(<Cookies />)} />
                  <Route path="/legal" element={withCover(<LegalAdvice />)} />
                  <Route path="/privacy" element={withCover(<Privacy />)} />
                  <Route path="*" element={withCover(<NotFound />)} />
                </Routes>
              </AnimatePresence>
              {!cookies.cookieConsent && <CookieConsent />}
            </>
          )}
        </ContentProvider>
      </LanguageProvider>
    </HelmetProvider>
  );
};

export default App;
