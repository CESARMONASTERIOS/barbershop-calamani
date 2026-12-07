import { h } from "../../react-runtime.js";

export function ProjectMilestoneCard({ item, phase }) {
  return h(
    "div",
    {
      className: "soon",
      key: item[1],
      style: { background: item[3] },
    },
    h("div", { className: "ico" }, item[0]),
    h("b", null, item[1]),
    h("small", null, phase ? `${item[2]} · pendiente` : "Pendiente"),
  );
}
