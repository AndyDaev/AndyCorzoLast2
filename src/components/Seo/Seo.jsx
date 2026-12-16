import { useContext } from "react";
import { Helmet } from "react-helmet-async";
import { LanguageContext } from "../../context/LanguageContext";
import { useContent } from "../../context/content-context";
import { pick, toLang } from "../../lib/content";
import { buildSocialImage } from "../../lib/images";

export const SITE_URL = "https://www.andycorzo.com";

/**
 * Título, descripción y vista previa al compartir (Open Graph / Twitter) de cada página.
 * Sin props usa los textos por defecto del panel (Ajustes → SEO).
 */
const Seo = ({ title, description, image, path = "/" }) => {
  const { language } = useContext(LanguageContext);
  const lang = toLang(language);
  const { settings } = useContent();

  const finalTitle = title || pick(settings?.seo?.title, lang);
  const finalDescription = description || pick(settings?.seo?.description, lang);
  const finalImage = buildSocialImage(image || settings?.seo?.image, SITE_URL);
  const url = `${SITE_URL}${path}`;

  return (
    <Helmet>
      <html lang={lang} />
      <title>{finalTitle}</title>
      <meta name="description" content={finalDescription} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Andy Corzo" />
      <meta property="og:title" content={finalTitle} />
      <meta property="og:description" content={finalDescription} />
      <meta property="og:url" content={url} />
      {finalImage && <meta property="og:image" content={finalImage} />}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={finalTitle} />
      <meta name="twitter:description" content={finalDescription} />
      {finalImage && <meta name="twitter:image" content={finalImage} />}
    </Helmet>
  );
};

export default Seo;
