import { h } from "../react-runtime.js";

export function StatCard({ value, label }) {
  return h(
    "div",
    { className: "stat" },
    h("b", null, value),
    label,
  );
}
