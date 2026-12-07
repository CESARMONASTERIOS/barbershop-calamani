import { React, h } from "../react-runtime.js";
import * as M from "../model.js";
import { BookingForm } from "./BookingForm.js";

export function BookingController() {
  const today = M.ymd(new Date());
  const [form, setForm] = React.useState({
    nombre: "",
    ci: "",
    tel: "",
    suc: M.SUC[0][0],
    barb: "",
    serv: "Corte moderno",
    fecha: today,
    hora: "",
  });
  const [appointments, setAppointments] = React.useState(M.loadCitas);
  const [message, setMessage] = React.useState(null);
  const [errors, setErrors] = React.useState({});

  const saveAppointments = (nextAppointments) => {
    setAppointments(nextAppointments);
    M.saveCitas(nextAppointments);
  };

  const changeField = (field, value) => {
    setErrors((current) => ({ ...current, [field]: undefined }));
    setForm((current) => ({
      ...current,
      [field]: value,
      ...(field === "suc" ? { barb: "", hora: "" } : {}),
      ...(["barb", "fecha", "serv"].includes(field) ? { hora: "" } : {}),
    }));
  };

  const barbersForBranch = M.BARB.filter((barber) => barber[2] === form.suc);
  const selectedBarber = M.BARB.find(
    (barber) => String(barber[0]) === form.barb,
  );
  const selectedService = M.SERV.find((service) => service[1] === form.serv);
  const serviceDuration = Math.ceil(selectedService[3] / 60);
  const barberWorks =
    selectedBarber && form.fecha && M.trabaja(selectedBarber[3], form.fecha);
  const currentHour = new Date().getHours();
  const availableSlots = [];

  if (selectedBarber && barberWorks) {
    for (
      let hour = selectedBarber[4];
      hour + serviceDuration <= selectedBarber[5];
      hour++
    ) {
      availableSlots.push(hour);
    }
  }

  const isSlotUnavailable = (hour) =>
    appointments.some(
      (appointment) =>
        appointment.barb === form.barb &&
        appointment.fecha === form.fecha &&
        appointment.estado !== "cancelada" &&
        hour <
          appointment.hora + Math.ceil(appointment.dur / 60) &&
        appointment.hora < hour + serviceDuration,
    ) || (form.fecha === today && hour <= currentHour);

  const submitReservation = async (event) => {
    event.preventDefault();
    setMessage(null);

    const validationErrors = M.validar(
      form,
      appointments,
      selectedBarber,
    );
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const appointment = {
      ...form,
      nombre: form.nombre.trim().replace(/\s+/g, " "),
      id: M.newReservationCode(),
      estado: "pendiente",
      dur: selectedService[3],
      wa: "pendiente",
    };

    if (M.API) {
      try {
        const response = await fetch(`${M.API}/api/reservas`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...appointment,
            barbero: M.bn(appointment.barb),
          }),
        });
        const result = await response.json();
        if (!response.ok) {
          throw new Error(result.error || "No se pudo guardar la reserva.");
        }
        appointment.wa = result.whatsapp || "enviado";
      } catch (error) {
        console.error("No se pudo enviar la reserva al servidor.", error);
        appointment.wa = "error";
      }
    }

    saveAppointments([...appointments, appointment]);
    setMessage(appointment);
    setForm((current) => ({ ...current, hora: "" }));
  };

  return h(BookingForm, {
    f: form,
    set: changeField,
    er: errors,
    hoy: today,
    bs: barbersForBranch,
    b: selectedBarber,
    s: selectedService,
    trab: barberWorks,
    slots: availableSlots,
    bad: isSlotUnavailable,
    msg: message,
    enviar: submitReservation,
  });
}
