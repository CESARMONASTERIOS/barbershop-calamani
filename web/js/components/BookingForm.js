import { h } from "../react-runtime.js";
import { SERV, SUC, bn, hh, msgNeg } from "../model.js";

export function BookingForm({
  f,
  set,
  er,
  hoy,
  bs,
  b,
  s,
  trab,
  slots,
  bad,
  msg,
  enviar,
}) {
  const labelField = (key, text, element) =>
    h(
      "label",
      { className: er[key] ? "bad" : "" },
      text,
      element,
      er[key] && h("span", { className: "fe" }, er[key]),
    );

  return h(
    "form",
    { onSubmit: enviar, noValidate: true },
    labelField(
      "nombre",
      "Nombre completo",
      h("input", {
        value: f.nombre,
        maxLength: 60,
        onChange: (event) => set("nombre", event.target.value),
        placeholder: "Ej. Juan Pérez",
      }),
    ),
    labelField(
      "ci",
      "Cédula de identidad",
      h("input", {
        inputMode: "numeric",
        maxLength: 9,
        value: f.ci,
        onChange: (event) =>
          set("ci", event.target.value.replace(/\D/g, "")),
        placeholder: "Solo números",
      }),
    ),
    labelField(
      "tel",
      "Celular / WhatsApp (+591)",
      h("input", {
        inputMode: "numeric",
        maxLength: 8,
        value: f.tel,
        onChange: (event) =>
          set("tel", event.target.value.replace(/\D/g, "")),
        placeholder: "Ej. 71234567",
      }),
    ),
    labelField(
      "suc",
      "Sucursal",
      h(
        "select",
        {
          value: f.suc,
          onChange: (event) => set("suc", event.target.value),
        },
        SUC.map(([name]) => h("option", { key: name }, name)),
      ),
    ),
    labelField(
      "serv",
      "Servicio",
      h(
        "select",
        {
          value: f.serv,
          onChange: (event) => set("serv", event.target.value),
        },
        SERV.map((service) =>
          h("option", { key: service[1] }, service[1]),
        ),
      ),
    ),
    labelField(
      "barb",
      "Barbero",
      h(
        "select",
        {
          value: f.barb,
          onChange: (event) => set("barb", event.target.value),
        },
        h("option", { value: "" }, "Elige…"),
        bs.map((barber) =>
          h(
            "option",
            { key: barber[0], value: barber[0] },
            `${barber[1]} · ${barber[3]}`,
          ),
        ),
      ),
    ),
    labelField(
      "fecha",
      "Fecha",
      h("input", {
        type: "date",
        min: hoy,
        value: f.fecha,
        onChange: (event) => set("fecha", event.target.value),
      }),
    ),
    b &&
      !trab &&
      f.fecha &&
      h(
        "div",
        { className: "err" },
        `${b[1]} no atiende ese día (${b[3]}). Elige otra fecha u otro barbero.`,
      ),
    b &&
      trab &&
      h(
        "div",
        { className: "slots" },
        slots.map((time) =>
          h(
            "button",
            {
              type: "button",
              key: time,
              disabled: bad(time),
              className: f.hora === time ? "on" : "",
              onClick: () => set("hora", time),
            },
            hh(time),
          ),
        ),
        er.hora &&
          h(
            "span",
            { className: "fe", style: { width: "100%" } },
            er.hora,
          ),
      ),
    h(
      "div",
      { className: "lead", style: { gridColumn: "1/-1", margin: 0 } },
      `Precio: Bs ${s[2]} · Duración aprox. ${s[3]} min. Te escribiremos por WhatsApp desde +591 76243108 para confirmar tu asistencia. Si no llegas a tu hora pierdes el adelanto.`,
    ),
    msg &&
      h(
        "div",
        { className: "ok" },
        `✅ ¡Cita reservada! Código ${msg.id} — ${msg.nombre}, ${msg.fecha} a las ${hh(msg.hora)} con ${bn(msg.barb)}.`,
        h(
          "div",
          { className: "sms" },
          h(
            "small",
            null,
            `💬 WhatsApp de +591 76243108 a +591 ${msg.tel} · ${
              msg.wa === "enviado" ? "✔ enviado" : "⏳ pendiente de envío"
            }`,
          ),
          h("p", null, msgNeg(msg)),
        ),
        msg.wa !== "enviado" &&
          h(
            "p",
            { style: { fontSize: 13, margin: "8px 0 0" } },
            "El envío automático necesita el servidor de WhatsApp (carpeta server).",
          ),
      ),
    h(
      "button",
      {
        className: "btn",
        type: "submit",
        style: { gridColumn: "1/-1" },
      },
      "💈 Sacar cita",
    ),
  );
}
