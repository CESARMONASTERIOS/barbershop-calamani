import { h } from "../react-runtime.js";

export function Hero({ role, team }) {
  const isAdmin = role === "admin";
  return h(
    "header",
    { className: "hero" },
    h("div", { className: "pole" }),
    isAdmin &&
      h(
        "div",
        { className: "uni" },
        "Universidad Mayor de San Andrés · Carrera de Informática",
      ),
    h(
      "span",
      { className: "tag" },
      isAdmin ? "Análisis y Diseño de Sistemas" : "Reservas en línea",
    ),
    h("h1", null, "BarberShop Calamani"),
    h(
      "p",
      null,
      isAdmin
        ? "Sistema de gestión integral y reservas para BarberShop Calamani: citas, inventario, comisiones y reportes en una sola plataforma."
        : "Consulta nuestros servicios, elige sucursal y reserva tu próxima cita.",
    ),
    h("a", { className: "btn", href: "#reservar" }, "💈 Sacar cita"),
    isAdmin && h("a", { className: "btn o", href: "#fase1" }, "Ver proyecto"),
    isAdmin &&
      h(
        "div",
        { className: "team" },
        team.map((name) => h("span", { key: name }, name)),
      ),
  );
}
