import { h, Fragment } from "../../react-runtime.js";
import { DataDictionarySection } from "./DataDictionarySection.js";
import { DiagramsSection } from "./DiagramsSection.js";
import { DfdSection } from "./DfdSection.js";
import { UmlSection } from "./UmlSection.js";
import { VideosSection } from "./VideosSection.js";

export function AdminProjectSections() {
  return h(
    Fragment,
    null,
    h(DfdSection),
    h(DiagramsSection),
    h(VideosSection),
    h(DataDictionarySection),
    h(UmlSection),
  );
}
