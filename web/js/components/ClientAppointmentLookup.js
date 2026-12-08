import * as M from "../model.js";
import { React, h } from "../react-runtime.js";

export function ClientAppointmentLookup() {
    const [codigo, setCodigo] = React.useState("");
    const [ci, setCi] = React.useState("");
    const [cita, setCita] = React.useState(null);
    const [error, setError] = React.useState("");
    const [consultando, setConsultando] = React.useState(false);

    const consultar = async (event) => {
      event.preventDefault();
      setCita(null);
      setError("");

      const codigoNormalizado = codigo.trim().toUpperCase();
      const ciNormalizado = ci.trim();
      if (!/^[A-Z0-9-]{1,10}$/.test(codigoNormalizado) || !/^\d{6,9}$/.test(ciNormalizado)) {
        setError("Revisa el código de reserva y la cédula (de 6 a 9 dígitos).");
        return;
      }

      setConsultando(true);
      try {
        let reserva;
        if (M.API) {
          const query = new URLSearchParams({ ci: ciNormalizado });
          const response = await fetch(
            `${M.API}/api/reservas/${encodeURIComponent(codigoNormalizado)}?${query}`,
          );
          const contentType = response.headers.get("content-type") || "";
          if (!contentType.toLowerCase().includes("application/json")) {
            throw new Error(
              "El servicio de consulta no respondió correctamente. Inténtalo más tarde.",
            );
          }
          const result = await response.json();
          if (!response.ok) {
            throw new Error(result.error || "No se pudo consultar la cita.");
          }
          reserva = result.cita;
        } else {
          reserva = buscarCitaLocal(codigoNormalizado, ciNormalizado);
          if (!reserva) {
            throw new Error(
              "No encontramos una cita guardada en este dispositivo. Verifica tus datos o consulta desde el dispositivo donde reservaste.",
            );
          }
        }

        if (!reserva) {
          throw new Error("El servicio no devolvió los datos de la cita.");
        }
        setCita(reserva);
      } catch (requestError) {
        setError(
          requestError instanceof TypeError
            ? "No se pudo conectar con el servicio de citas. Inténtalo más tarde."
            : requestError.message || "No se pudo consultar la cita.",
        );
      } finally {
        setConsultando(false);
      }
    };

    const barbero = cita && M.BARB.find(
      (item) => String(item[0]) === String(cita.barb),
    );
    const hora =
      cita &&
      (String(cita.hora).includes(":")
        ? String(cita.hora).slice(0, 5)
        : M.hh(cita.hora));

    return h(
      React.Fragment,
      null,
      h(
        "form",
        { className: "appointment-lookup", onSubmit: consultar, noValidate: true },
        h(
          "p",
          {
            className: "lead",
            id: "appointment-lookup-help",
            style: { gridColumn: "1 / -1", margin: 0 },
          },
          "Usa el código mostrado al finalizar tu reserva y la misma cédula registrada.",
        ),
        h(
          "label",
          null,
          "Código de reserva",
          h("input", {
            value: codigo,
            maxLength: 10,
            onChange: (event) => setCodigo(event.target.value.toUpperCase()),
            placeholder: "Ej. BC1234ABCD",
            autoComplete: "off",
            autoCapitalize: "characters",
            spellCheck: false,
            required: true,
            "aria-describedby": "appointment-lookup-help",
          }),
        ),
        h(
          "label",
          null,
          "Cédula de identidad",
          h("input", {
            value: ci,
            inputMode: "numeric",
            maxLength: 9,
            onChange: (event) => setCi(event.target.value.replace(/\D/g, "")),
            placeholder: "La cédula usada al reservar",
            autoComplete: "off",
            minLength: 6,
            required: true,
            "aria-describedby": "appointment-lookup-help",
          }),
        ),
        error && h("div", { className: "err", role: "alert" }, error),
        h(
          "button",
          { className: "btn", type: "submit", disabled: consultando },
          consultando ? "Buscando…" : "Buscar mi cita",
        ),
      ),
      cita &&
        h(
          "article",
          { className: "appointment-result", "aria-live": "polite" },
          h("h3", null, `Reserva ${cita.codigo || cita.id}`),
          h("p", null, `${cita.fecha} · ${hora}`),
          h("p", null, `Servicio: ${cita.serv}`),
          cita.suc && h("p", null, `Sucursal: ${cita.suc}`),
          barbero && h("p", null, `Barbero: ${barbero[1]}`),
          h("span", { className: `pill st-${cita.estado}` }, cita.estado),
        ),
    );
  }

  function buscarCitaLocal(codigo, ci) {
    return M.loadCitas().find(
      (reserva) =>
        reserva.id.toUpperCase() === codigo && reserva.ci === ci,
    );
  }
