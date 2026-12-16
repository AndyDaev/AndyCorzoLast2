import { createContext, useContext } from "react";
import snapshot from "../content/snapshot.json";

// Contenido de la web (proyectos, ajustes, FAQ). Por defecto, la copia local en src/content/snapshot.json.
export const ContentContext = createContext({ content: snapshot, ready: true });

export const useContent = () => useContext(ContentContext).content;
export const useContentReady = () => useContext(ContentContext).ready;
