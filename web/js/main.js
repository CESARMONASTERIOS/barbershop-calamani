import { AppView } from "./App.js";
import { BookingController } from "./components/BookingController.js";
import { h } from "./react-runtime.js";

const rootElement = document.getElementById("root");
if (!rootElement) {
  throw new Error("No se encontró el elemento #root para montar la aplicación.");
}
if (!globalThis.ReactDOM?.createRoot) {
  throw new Error("ReactDOM no se cargó. Revisa la conexión al CDN de ReactDOM.");
}

globalThis.ReactDOM.createRoot(rootElement).render(
  h(AppView, { BookingController }),
);
