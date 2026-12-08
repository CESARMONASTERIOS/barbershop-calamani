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
      lead: "Consulta el estado de tu reserva con el código que recibiste al agendar y la cédula del titular.",
    },
    h(ClientAppointmentLookup),
  );
}
