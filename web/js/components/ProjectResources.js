import { h } from "../react-runtime.js";
import { DiagramCard } from "./DiagramCard.js";
import { YoutubeCard } from "./YoutubeCard.js";

const DIAGRAMS = [
  {
    id: "diagrama-clases-uml",
    title: "Diagrama de clases UML",
    src: "./images/diagramas/diagrama-clases-uml.png",
    concept: "Representa las clases del sistema, sus atributos, operaciones y relaciones.",
  },
  {
    id: "diagrama-casos-uso-extendido",
    title: "Diagrama de casos de uso extendido",
    src: "./images/diagramas/diagrama-casos-uso.png",
    concept: "Muestra cómo interactúan los actores con las funciones disponibles del sistema.",
  },
  {
    id: "diagrama-casos-uso-negocio",
    title: "Diagrama de casos de uso de negocio",
    src: "./images/diagramas/diagrama-casos-uso-negocio.png",
    concept: "Resume los procesos principales del negocio y quién participa en cada uno.",
  },
  {
    id: "diagrama-contexto",
    title: "Diagrama de contexto",
    src: "./images/diagramas/diagrama-contexto.png",
    concept: "Delimita el sistema y presenta sus actores externos y flujos de información.",
  },
  {
    id: "contexto-barbershop",
    title: "Diagrama de contexto del sistema",
    src: "./images/diagramas/contexto-barbershop.png",
    concept: "Describe los intercambios entre BarberShop Calamani, sus usuarios y WhatsApp Business.",
  },
  {
    id: "dfd-nivel-0",
    title: "DFD Nivel 0: procesos generales",
    src: "./images/diagramas/dfd-nivel-0.png",
    concept: "Presenta una vista general de los procesos y almacenes de datos del negocio.",
  },
  {
    id: "dfd-nivel-1-gestion-citas",
    title: "DFD Nivel 1: gestión de citas",
    src: "./images/diagramas/dfd-nivel-1-gestion-citas.png",
    concept: "Desglosa la gestión de citas, atenciones, personal, inventario y reportes.",
  },
  {
    id: "dfd-nivel-2-registro-reserva",
    title: "DFD Nivel 2: registro de reserva",
    src: "./images/diagramas/dfd-nivel-2-registro-reserva.png",
    concept: "Explica cómo se registran los datos del cliente, la reserva y su confirmación.",
  },
  {
    id: "dfd-nivel-3-disponibilidad",
    title: "DFD Nivel 3: disponibilidad",
    src: "./images/diagramas/dfd-nivel-3-disponibilidad.png",
    concept: "Detalla la validación del horario del barbero y la comprobación de cruces y bloqueos.",
  },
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
    DIAGRAMS.map(({ id, title, src, concept }) =>
      h(DiagramCard, { key: id, id, title, src, concept }),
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
