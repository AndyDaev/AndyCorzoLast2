// Pestaña "Estadísticas" del panel: muestra tu panel público de Umami (visitas, de dónde vienen,
// clics en botones y envíos del formulario) sin salir de Sanity.
const shareUrl = process.env.SANITY_STUDIO_UMAMI_SHARE_URL;

const box = {
  maxWidth: 640,
  margin: "4rem auto",
  padding: "2rem",
  fontFamily: "system-ui, sans-serif",
  lineHeight: 1.6,
};

export const StatsTool = () => {
  if (!shareUrl) {
    return (
      <div style={box}>
        <h2>Estadísticas</h2>
        <p>Aún no está conectado Umami.</p>
        <ol>
          <li>En Umami Cloud, abre tu web → <strong>Edit</strong> → <strong>Share URL</strong> y actívalo.</li>
          <li>
            Copia el enlace y pégalo en <code>studio/.env</code> como <code>SANITY_STUDIO_UMAMI_SHARE_URL=...</code>
          </li>
          <li>
            Vuelve a desplegar el panel con <code>npm run deploy</code> dentro de la carpeta <code>studio</code>.
          </li>
        </ol>
      </div>
    );
  }

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <div style={{ padding: "0.5rem 1rem", fontFamily: "system-ui, sans-serif", fontSize: 13 }}>
        Visitas y clics de andycorzo.com ·{" "}
        <a href={shareUrl} target="_blank" rel="noreferrer">
          abrir en pestaña nueva
        </a>
      </div>
      <iframe title="Estadísticas de Umami" src={shareUrl} style={{ flex: 1, width: "100%", border: 0 }} />
    </div>
  );
};

export const statsTool = () => ({
  name: "estadisticas",
  title: "Estadísticas",
  component: StatsTool,
});
