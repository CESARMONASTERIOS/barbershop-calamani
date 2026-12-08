import { h } from "../react-runtime.js";
import { DiagramCard } from "./DiagramCard.js";
import { YoutubeCard } from "./YoutubeCard.js";

const DIAGRAMS = [
  ["Diagrama de clases UML", "./images/diagramas/diagrama-clases-uml.png"],
  ["Diagrama de casos de uso extendido", "./images/diagramas/diagrama-casos-uso.png"],
  ["Diagrama de casos de uso de negocio", "./images/diagramas/diagrama-casos-uso-negocio.png"],
  ["Diagrama de contexto", "./images/diagramas/diagrama-contexto.png"],
  ["Diagrama de contexto del sistema", "./images/diagramas/contexto-barbershop.png"],
  ["DFD Nivel 0: procesos generales", "./images/diagramas/dfd-nivel-0.png"],
  ["DFD Nivel 1: gestión de citas", "./images/diagramas/dfd-nivel-1-gestion-citas.png"],
  ["DFD Nivel 2: registro de reserva", "./images/diagramas/dfd-nivel-2-registro-reserva.png"],
  ["DFD Nivel 3: disponibilidad", "./images/diagramas/dfd-nivel-3-disponibilidad.png"],
];

const VIDEOS = [
  [
    "Presentación del proyecto",
    "https://www.youtube.com/watch?v=8sj2v62E3S4",
  ],
  [
    "Demostración del sistema",
    "https://www.youtube.com/watch?v=MdEZx8OAD80",
  ],
];

export function DiagramsGallery() {
  return h(
    "div",
    { className: "diagrams-grid" },
    DIAGRAMS.map(([title, src]) =>
      h(DiagramCard, { key: src, title, src }),
    ),
  );
}

export function YoutubeLinks() {
  return h(
    "div",
    { className: "youtube-grid" },
    VIDEOS.map(([title, href], index) =>
      h(YoutubeCard, { key: href, title, href, index }),
    ),
  );
}
