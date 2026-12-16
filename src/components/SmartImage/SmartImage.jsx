import { useEffect, useRef, useState } from "react";
import { buildImageUrl, buildPlaceholderUrl, buildSrcSet } from "../../lib/images";

/**
 * Imagen optimizada para toda la web.
 * - Pide el tamaño justo (srcset) en formato moderno (WebP/AVIF) a ImageKit o Sanity.
 * - Muestra una miniatura borrosa y carga la imagen real al acercarse a la pantalla.
 * - `priority` para la imagen principal visible al entrar (se carga ya y con prioridad alta).
 */
const SmartImage = ({
  src,
  alt = "",
  width = 1600,
  sizes = "100vw",
  quality = 80,
  priority = false,
  className,
  style,
}) => {
  const full = buildImageUrl(src, { width, quality });
  const srcSet = buildSrcSet(src, width, quality);
  const placeholder = buildPlaceholderUrl(src);
  const ref = useRef(null);
  const [loaded, setLoaded] = useState(priority || !placeholder);

  useEffect(() => {
    if (priority || !placeholder) return undefined;
    setLoaded(false);
    const el = ref.current;
    if (!el) return undefined;
    let cancelled = false;

    const load = () => {
      const img = new Image();
      if (srcSet) {
        img.sizes = sizes;
        img.srcset = srcSet;
      }
      img.src = full;
      const done = () => {
        if (!cancelled) setLoaded(true);
      };
      if (img.decode) img.decode().then(done, done);
      else img.onload = img.onerror = done;
    };

    if (!("IntersectionObserver" in window)) {
      load();
      return () => {
        cancelled = true;
      };
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          load();
        }
      },
      { rootMargin: "800px 0px" }
    );
    io.observe(el);
    return () => {
      cancelled = true;
      io.disconnect();
    };
  }, [full, srcSet, sizes, placeholder, priority]);

  return (
    <img
      ref={ref}
      src={loaded ? full : placeholder}
      srcSet={loaded ? srcSet : undefined}
      sizes={loaded && srcSet ? sizes : undefined}
      alt={alt}
      className={className}
      style={style}
      decoding="async"
      loading={priority ? "eager" : undefined}
      {...(priority ? { fetchpriority: "high" } : {})}
    />
  );
};

export default SmartImage;
