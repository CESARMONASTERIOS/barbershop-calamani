import { h } from "../../react-runtime.js";
import { SERV } from "../../model.js";
import { Card } from "../Card.js";
import { Section } from "../Section.js";

export function ServicesSection() {
  return h(
    Section,
    {
      id: "servicios",
      eyebrow: "Servicios y precios",
      title: "Nuestros estilos",
      lead: "Precios referenciales de ejemplo; se reemplazan por los reales de la barbería.",
    },
    h(
      "div",
      { className: "grid" },
      SERV.map(([icon, name, price, duration, description]) =>
        h(
          Card,
          { key: name },
          h("div", { className: "ico" }, icon),
          h("h3", null, name),
          h("p", null, description),
          h("div", { className: "price" }, `Bs ${price}`),
          h("span", { className: "pill" }, `⏱ ${duration} min`),
        ),
      ),
    ),
  );
}
