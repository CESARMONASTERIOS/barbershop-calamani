import { h } from "../../react-runtime.js";
import { ClientAppointmentLookup } from "../ClientAppointmentLookup.js";
import { Section } from "../Section.js";

export function ClientAppointmentSection() {
  return h(
    Section,
    {
      id: "mis-citas",
      eyebrow: "Tus reservas",
      title: "Consulta tu cita",
      lead: "Ingresa el código de reserva y la cédula que usaste al reservar.",
    },
    h(ClientAppointmentLookup),
  );
}
