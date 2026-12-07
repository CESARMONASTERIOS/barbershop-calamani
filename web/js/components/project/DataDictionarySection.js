import { h } from "../../react-runtime.js";
import { DD, SOON } from "../../model.js";
import { Section } from "../Section.js";
import { ProjectMilestoneCard } from "./ProjectMilestoneCard.js";

function DataTable({ table }) {
  return h(
    "details",
    null,
    h("summary", null, `🗂 ${table.n} · ${table.f.length} campos`),
    h(
      "div",
      { className: "sc" },
      h(
        "table",
        null,
        h(
          "thead",
          null,
          h(
            "tr",
            null,
            ["Campo", "Tipo", "Clave"].map((heading) =>
              h("th", { key: heading }, heading),
            ),
          ),
        ),
        h(
          "tbody",
          null,
          table.f.map(([field, type, key]) =>
            h(
              "tr",
              { key: field },
              h("td", null, field),
              h("td", null, type),
              h("td", { className: "k" }, key || ""),
            ),
          ),
        ),
      ),
    ),
  );
}

export function DataDictionarySection() {
  const phaseItems = SOON.filter(
    (item) => item[2] === "Fase II" || item[2] === "Fase I",
  );
  return h(
    Section,
    {
      id: "fase2",
      eyebrow: "Fase II",
      title: "Análisis y diseño estructurado",
      lead: "Diccionario de datos: toca una tabla para ver sus campos.",
    },
    DD.map((table) => h(DataTable, { key: table.n, table })),
    h(
      "div",
      { className: "grid", style: { marginTop: 20 } },
      phaseItems.map((item) =>
        h(ProjectMilestoneCard, {
          key: item[1],
          item,
          phase: true,
        }),
      ),
    ),
  );
}
