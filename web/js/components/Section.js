import { h } from "../react-runtime.js";

export function Section({ id, eyebrow, title, lead, children }) {
  return h(
    "section",
    { id },
    h("div", { className: "eyebrow" }, eyebrow),
    h("h2", null, title),
    lead && h("p", { className: "lead" }, lead),
    children,
  );
}
