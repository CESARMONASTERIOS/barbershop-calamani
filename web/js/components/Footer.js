import { h } from "../react-runtime.js";

export function Footer({ role }) {
  return h(
    "footer",
    null,
    role === "admin"
      ? "BarberShop Calamani · Publicación incremental · Entrega y defensa: 08-12-2026"
      : "BarberShop Calamani · Reserva tu próxima visita",
  );
}
