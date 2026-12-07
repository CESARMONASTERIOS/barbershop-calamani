import { h } from "../react-runtime.js";

export function Card({ className = "card", children, ...attributes }) {
  return h("div", { ...attributes, className }, children);
}
