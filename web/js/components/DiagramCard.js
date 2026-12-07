import { h } from "../react-runtime.js";

export function DiagramCard({ title, src }) {
  return h(
    "figure",
    { className: "diagram-card" },
    h(
      "a",
      { href: src, target: "_blank", rel: "noopener" },
      h("img", { src, alt: title, loading: "lazy" }),
    ),
    h("figcaption", null, title),
  );
}
