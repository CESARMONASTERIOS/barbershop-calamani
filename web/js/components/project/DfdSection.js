import { h } from "../../react-runtime.js";
import { DfdDiagram } from "../ProjectDiagrams.js";
import { Section } from "../Section.js";

export function DfdSection() {
  return h(
    Section,
    {
      id: "modelos",
      eyebrow: "Fase II · Análisis estructurado",
      title: "Modelo ambiental y de comportamiento",
      lead: "Modelo ambiental y, aparte, el modelo de comportamiento (DFD niveles 0, 1, 2 y 3).",
    },
    h(DfdDiagram),
  );
}
