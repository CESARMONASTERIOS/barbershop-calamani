import { h } from "../../react-runtime.js";
import { SOON } from "../../model.js";
import { Section } from "../Section.js";
import { UmlDiagram } from "../ProjectDiagrams.js";
import { ProjectMilestoneCard } from "./ProjectMilestoneCard.js";

export function UmlSection() {
  return h(
    Section,
    {
      id: "fase3",
      eyebrow: "Fase III",
      title: "Análisis y diseño orientado a objetos",
      lead: "Diagrama de clases UML completo del sistema.",
    },
    h(UmlDiagram),
    h(
      "div",
      { className: "grid", style: { marginTop: 20 } },
      SOON.filter((item) => item[2] === "Fase III").map((item) =>
        h(ProjectMilestoneCard, { key: item[1], item }),
      ),
    ),
  );
}
