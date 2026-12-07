import { h } from "../../react-runtime.js";
import { YoutubeLinks } from "../ProjectResources.js";
import { Section } from "../Section.js";

export function VideosSection() {
  return h(
    Section,
    {
      id: "videos",
      eyebrow: "Material audiovisual",
      title: "Videos de YouTube",
      lead: "Presentación y demostración del proyecto. Los enlaces permiten buscar videos relacionados en YouTube.",
    },
    h(YoutubeLinks),
  );
}
