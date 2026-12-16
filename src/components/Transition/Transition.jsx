import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import "./Transition.css";

// Si la persona tiene activado "reducir movimiento" en su sistema, la transición es casi instantánea.
const REDUCED_MOTION =
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

// Tiempos de la transición (segundos). Bájalos para más rapidez, súbelos para más dramatismo.
const BLOCK_DURATION = REDUCED_MOTION ? 0.15 : 0.35; // lo que tarda cada bloque en moverse
const RANDOM_SPREAD = REDUCED_MOTION ? 0 : 0.2; // aleatoriedad del "parpadeo" de los bloques
const ROW_STAGGER = REDUCED_MOTION ? 0 : 0.02; // retraso entre filas (barrido de abajo a arriba)
const BLOCK_EASE = [0.22, 1, 0.36, 1];

const calculateRandomBlockDelay = (rowIndex, totalRows) => {
  const blockDelay = Math.random() * RANDOM_SPREAD;
  const rowDelay = (totalRows - rowIndex - 1) * ROW_STAGGER;
  return blockDelay + rowDelay;
};

// Máximo que esperamos a que carguen las imágenes visibles antes de destapar la página.
const MAX_WAIT_MS = 2000;

// Espera a que las imágenes que se ven en pantalla (y las fuentes) estén listas.
const waitForVisibleAssets = (root) => {
  const imgs = Array.from(root.querySelectorAll("img")).filter((img) => {
    const r = img.getBoundingClientRect();
    return r.top < window.innerHeight && r.bottom > 0 && img.src;
  });
  const pending = imgs.map((img) =>
    img.complete
      ? Promise.resolve()
      : new Promise((resolve) => {
          img.addEventListener("load", resolve, { once: true });
          img.addEventListener("error", resolve, { once: true });
        })
  );
  const fonts = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  return Promise.all([...pending, fonts]);
};

const Transition = (Page) => {
  return function TransitionPage() {
    const rootRef = useRef(null);
    const [ready, setReady] = useState(false);

    useEffect(() => {
      let cancelled = false;
      const done = () => !cancelled && setReady(true);
      // Dos frames para que la página pinte sus imágenes antes de medirlas
      const raf = requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          if (!rootRef.current) return done();
          Promise.race([
            waitForVisibleAssets(rootRef.current),
            new Promise((resolve) => setTimeout(resolve, MAX_WAIT_MS)),
          ]).then(done);
        })
      );
      return () => {
        cancelled = true;
        cancelAnimationFrame(raf);
      };
    }, []);

    return (
    <div className="transition-root" ref={rootRef}>
      <Page />

      <div className="blocks-container transition-in">
        {Array.from({ length: 10 }).map((_, rowIndex) => (
          <div className="row" key={rowIndex}>
            {Array.from({ length: 13 }).map((_, blockIndex) => (
              <motion.div
                key={blockIndex}
                className="block"
                initial={{ scaleY: 1 }}
                animate={{ scaleY: ready ? 0 : 1 }}
                exit={{ scaleY: 0 }}
                transition={{
                  duration: BLOCK_DURATION,
                  ease: BLOCK_EASE,
                  delay: calculateRandomBlockDelay(rowIndex, 10),
                }}
              ></motion.div>
            ))}
          </div>
        ))}
      </div>

      <div className="blocks-container transition-out">
        {Array.from({ length: 10 }).map((_, rowIndex) => (
          <div className="row" key={rowIndex}>
            {Array.from({ length: 13 }).map((_, blockIndex) => (
              <motion.div
                key={blockIndex}
                className="block"
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 0 }}
                exit={{ scaleY: 1 }}
                transition={{
                  duration: BLOCK_DURATION,
                  ease: BLOCK_EASE,
                  delay: calculateRandomBlockDelay(rowIndex, 10),
                }}
              ></motion.div>
            ))}
          </div>
        ))}
      </div>
    </div>
    );
  };
};

export default Transition;
