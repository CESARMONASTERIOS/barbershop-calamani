import { h } from "../../react-runtime.js";
import { DD } from "../../model.js";
import { Section } from "../Section.js";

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
  return h(
    Section,
    {
      id: "fase2",
      eyebrow: "Fase II",
      title: "Análisis y diseño estructurado",
      lead: "Diccionario de datos: toca una tabla para ver sus campos.",
    },
    DD.map((table) => h(DataTable, { key: table.n, table })),
  );
}
