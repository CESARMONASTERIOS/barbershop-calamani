import { h } from "../../react-runtime.js";
import { Section } from "../Section.js";

export function BookingSection({ BookingController }) {
  return h(
    Section,
    {
      id: "reservar",
      eyebrow: "Reservas en línea",
      title: "Saca tu cita",
      lead: "Completa tus datos, elige barbero y horario.",
    },
    h(BookingController),
  );
}
