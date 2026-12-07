import { h } from "../react-runtime.js";

export function YoutubeCard({ title, href, index }) {
  return h(
    "a",
    {
      className: "youtube-card",
      href,
      target: "_blank",
      rel: "noopener noreferrer",
    },
    h("span", { className: "youtube-icon", "aria-hidden": true }, "▶"),
    h(
      "span",
      null,
      h("b", null, title),
      h("small", null, `Video ${index + 1} · YouTube`),
    ),
    h("span", { "aria-hidden": true }, "↗"),
  );
}
