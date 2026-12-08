import { h } from "../react-runtime.js";

export function DiagramCard({ id, title, src, concept }) {
  return h(
    "figure",
    { id, className: "diagram-card" },
    h(
      "a",
      { href: src, target: "_blank", rel: "noopener" },
      h("img", { src, alt: title, loading: "lazy" }),
    ),
    h("figcaption", null, title),
    h("p", { className: "diagram-concept" }, concept),
    h(
      "a",
      {
        className: "btn diagram-open",
        href: src,
        target: "_blank",
        rel: "noopener",
      },
      "Ver diagrama",
    ),
  );
}
