import { h } from "../../react-runtime.js";
import { SUC } from "../../model.js";
import { Card } from "../Card.js";
import { Section } from "../Section.js";

export function BranchesSection() {
  return h(
    Section,
    {
      id: "sucursales",
      eyebrow: "Dónde estamos",
      title: "Sucursal",
      lead: "Atención todos los días de 09:00 a 21:00.",
    },
    h(
      "div",
      { className: "grid" },
      h(
        Card,
        null,
        h("div", { className: "map" }, "📍"),
        h("h3", null, SUC[0][0]),
        h("p", null, SUC[0][1]),
        h("p", null, "🕘 09:00 – 21:00"),
        h(
          "a",
          {
            className: "btn",
            href: "#reservar",
            style: { padding: "9px 20px", fontSize: 14 },
          },
          "Reservar aquí",
        ),
      ),
      h(
        Card,
        { style: { opacity: 0.75, borderStyle: "dashed" } },
        h("div", { className: "map" }, "🚧"),
        h("h3", null, "Próximamente"),
        h("p", null, "Otra sucursal muy pronto. ¡Estate atento!"),
        h("span", { className: "pill" }, "En preparación"),
      ),
    ),
  );
}
