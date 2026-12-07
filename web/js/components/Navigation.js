import { h } from "../react-runtime.js";

export function Navigation({ links }) {
  return h(
    "nav",
    null,
    links.map(([id, label]) =>
      h("a", { key: id, href: `#${id}` }, label),
    ),
  );
}
