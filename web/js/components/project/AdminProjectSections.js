import { h, Fragment } from "../../react-runtime.js";
import { DataDictionarySection } from "./DataDictionarySection.js";
import { DiagramsSection } from "./DiagramsSection.js";
import { VideosSection } from "./VideosSection.js";

export function AdminProjectSections() {
  return h(
    Fragment,
    null,
    h(DiagramsSection),
    h(VideosSection),
    h(DataDictionarySection),
  );
}
