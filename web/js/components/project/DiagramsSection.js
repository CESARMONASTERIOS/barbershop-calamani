import { h } from "../../react-runtime.js";
import { DiagramsGallery } from "../ProjectResources.js";
import { Section } from "../Section.js";

export function DiagramsSection() {
  return h(
    Section,
    {
      id: "diagramas",
      eyebrow: "Análisis y diseño del sistema",
      title: "Diagramas del proyecto",
      lead: "Modelos UML y de análisis elaborados para BarberShop Calamani.",
    },
    h(DiagramsGallery),
  );
}
