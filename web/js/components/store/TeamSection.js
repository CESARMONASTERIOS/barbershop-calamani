import { h } from "../../react-runtime.js";
import { BARB } from "../../model.js";
import { Card } from "../Card.js";
import { Section } from "../Section.js";

export function TeamSection() {
  return h(
    Section,
    {
      id: "equipo",
      eyebrow: "Nuestro equipo",
      title: "Barberos y horarios",
      lead: "Datos de ejemplo del equipo.",
    },
    h(
      "div",
      { className: "grid" },
      BARB.map(([id, name, location, days, start, end, specialties]) =>
        h(
          Card,
          { key: id },
          h("div", { className: "av" }, name[0]),
          h("h3", null, name),
          h("p", null, `📍 ${location}`),
          h(
            "p",
            null,
            `🕘 ${days}, ${String(start).padStart(2, "0")}:00–${String(end).padStart(2, "0")}:00`,
          ),
          specialties.map((specialty) =>
            h("span", { className: "pill", key: specialty }, specialty),
          ),
        ),
      ),
    ),
  );
}
