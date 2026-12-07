import { h } from "../../react-runtime.js";
import { PHASE1 } from "../../model.js";
import { Card } from "../Card.js";
import { Section } from "../Section.js";

export function PhaseOneSection() {
  return h(
    Section,
    {
      id: "fase1",
      eyebrow: "Fase I",
      title: "Generalidades y marco teórico",
      lead: "El diagnóstico del negocio y la propuesta.",
    },
    h(
      "div",
      { className: "grid" },
      PHASE1.map(([title, content], index) =>
        h(
          Card,
          {
            className: `card${index === 3 ? " wide" : ""}`,
            key: title,
          },
          h("div", { className: "n" }, index + 1),
          h("h3", null, title),
          Array.isArray(content)
            ? h(
                "ul",
                null,
                content.map((item) => h("li", { key: item }, item)),
              )
            : h("p", null, content),
        ),
      ),
    ),
  );
}
