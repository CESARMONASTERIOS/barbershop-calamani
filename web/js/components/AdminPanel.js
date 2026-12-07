import * as M from "../model.js";
import { React, h } from "../react-runtime.js";

const { hh, bn, wa, msgNeg } = M;

  function mensajeErrorApi(response, result, fallback) {
    return result.error || fallback;
  }

export function AdminPanel({ onAuthChange }) {
    const [citas, setCitas] = React.useState([]);
    const [autenticado, setAutenticado] = React.useState(false);
    const [revisandoSesion, setRevisandoSesion] = React.useState(true);
    const [cuentaConfigurada, setCuentaConfigurada] = React.useState(null);
    const [registroHabilitado, setRegistroHabilitado] = React.useState(false);
    const [cargandoCitas, setCargandoCitas] = React.useState(false);
    const [enviando, setEnviando] = React.useState(false);
    const [usuario, setUsuario] = React.useState("");
    const [password, setPassword] = React.useState("");
    const [error, setError] = React.useState("");

    React.useEffect(() => {
      let activo = true;
      fetch(`${M.API}/api/admin/session`, { credentials: "include" })
        .then(async (response) => {
          if (response.status === 401) {
            const setupResponse = await fetch(`${M.API}/api/admin/setup-status`);
            const setupResult = await setupResponse.json();
            if (!setupResponse.ok) {
              throw new Error(
                mensajeErrorApi(
                  setupResponse,
                  setupResult,
                  "No se pudo revisar el acceso administrativo.",
                ),
              );
            }
            return {
              authenticated: false,
              configured: setupResult.configured === true,
              setupEnabled: setupResult.setupEnabled === true,
            };
          }
          const result = await response.json();
          if (!response.ok) {
            throw new Error(
              mensajeErrorApi(response, result, "No se pudo verificar la sesión."),
            );
          }
          return {
            authenticated: result.authenticated === true,
            configured: true,
            setupEnabled: false,
          };
        })
        .then((status) => {
          if (!activo) return;
          setAutenticado(status.authenticated);
          setCuentaConfigurada(status.configured);
          setRegistroHabilitado(status.setupEnabled);
          onAuthChange(status.authenticated);
        })
        .catch((requestError) => {
          if (!activo) return;
          setError(requestError.message || "No se pudo verificar la sesión.");
          onAuthChange(false);
        })
        .finally(() => {
          if (activo) setRevisandoSesion(false);
        });

      return () => {
        activo = false;
      };
    }, [onAuthChange]);

    React.useEffect(() => {
      if (!autenticado) return;
      let activo = true;
      setCargandoCitas(true);
      fetch(`${M.API}/api/admin/reservas`, { credentials: "include" })
        .then(async (response) => {
          const result = await response.json();
          if (!response.ok) {
            throw new Error(
              mensajeErrorApi(response, result, "No se pudieron cargar las citas."),
            );
          }
          return result.citas || [];
        })
        .then((reservas) => {
          if (activo) setCitas(reservas);
        })
        .catch((requestError) => {
          if (activo) setError(requestError.message || "No se pudieron cargar las citas.");
        })
        .finally(() => {
          if (activo) setCargandoCitas(false);
        });

      return () => {
        activo = false;
      };
    }, [autenticado]);

    const cambiarEstado = async (id, estado) => {
      setEnviando(true);
      setError("");
      try {
        const response = await fetch(
          `${M.API}/api/admin/reservas/${encodeURIComponent(id)}`,
          {
            method: "PATCH",
            credentials: "include",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ estado }),
          },
        );
        const result = await response.json();
        if (!response.ok) {
          throw new Error(
            mensajeErrorApi(response, result, "No se pudo actualizar la cita."),
          );
        }
        setCitas((actuales) =>
          actuales.map((cita) =>
            cita.id === id ? { ...cita, estado } : cita,
          ),
        );
      } catch (requestError) {
        setError(requestError.message || "No se pudo actualizar la cita.");
      } finally {
        setEnviando(false);
      }
    };

    const ingresar = async (event) => {
      event.preventDefault();
      setEnviando(true);
      setError("");
      try {
        const esRegistro = cuentaConfigurada === false;
        const response = await fetch(
          `${M.API}/api/admin/${esRegistro ? "setup" : "login"}`,
          {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username: usuario.trim(), password }),
          },
        );
        const result = await response.json();
        if (!response.ok) {
          throw new Error(
            mensajeErrorApi(
              response,
              result,
              esRegistro
                ? "No se pudo crear la cuenta administrativa."
                : "No se pudo iniciar sesión.",
            ),
          );
        }
        setAutenticado(true);
        onAuthChange(true);
        setPassword("");
      } catch (requestError) {
        setError(requestError.message || "No se pudo iniciar sesión.");
      } finally {
        setEnviando(false);
      }
    };

    if (revisandoSesion) {
      return h(
        "section",
        { id: "admin", className: "role-admin" },
        h("p", { className: "lead" }, "Verificando sesión administrativa…"),
      );
    }

    if (!autenticado) {
      return h(
        "section",
        { id: "admin", className: "role-admin" },
        h("div", { className: "eyebrow" }, "Acceso administrativo"),
        h(
          "h2",
          null,
          cuentaConfigurada === false ? "Crear administrador" : "Administrador",
        ),
        cuentaConfigurada === null
          ? h(
              "p",
              { className: "fe", role: "alert" },
              error || "No se pudo revisar la configuración de administrador.",
            )
          : cuentaConfigurada === false && !registroHabilitado
            ? h(
                "p",
                { className: "fe", role: "alert" },
                "El registro inicial está deshabilitado. Habilítalo temporalmente en el servidor para crear la primera cuenta.",
              )
            : h(
                "form",
                { className: "login-card", onSubmit: ingresar },
                h(
                  "h3",
                  null,
                  cuentaConfigurada
                    ? "Iniciar sesión"
                    : "Crear primera cuenta",
                ),
                h(
                  "label",
                  null,
                  "Usuario",
                  h("input", {
                    value: usuario,
                    onChange: (event) => setUsuario(event.target.value),
                    autoComplete: "username",
                    minLength: 3,
                    maxLength: 40,
                    required: true,
                  }),
                ),
                h(
                  "label",
                  null,
                  "Contraseña",
                  h("input", {
                    type: "password",
                    value: password,
                    onChange: (event) => setPassword(event.target.value),
                    autoComplete: cuentaConfigurada
                      ? "current-password"
                      : "new-password",
                    minLength: cuentaConfigurada ? undefined : 12,
                    maxLength: 128,
                    required: true,
                  }),
                ),
                !cuentaConfigurada &&
                  h(
                    "p",
                    { className: "lead" },
                    "La primera cuenta se guardará en la base de datos y quedará iniciada automáticamente. Usa una contraseña de al menos 12 caracteres.",
                  ),
                error && h("div", { className: "fe", role: "alert" }, error),
                h(
                  "button",
                  { className: "btn", type: "submit", disabled: enviando },
                  enviando
                    ? cuentaConfigurada
                      ? "Verificando…"
                      : "Creando cuenta…"
                    : cuentaConfigurada
                      ? "Ingresar"
                      : "Crear cuenta e iniciar sesión",
                ),
              ),
      );
    }

    return h(
      "section",
      { id: "admin", className: "role-admin" },
      h("div", { className: "eyebrow" }, "Panel administrativo"),
      h("h2", null, "Citas reservadas"),
      h(
        "div",
        { className: "acts" },
        h(
          "button",
          {
            type: "button",
            className: "mini",
            onClick: async () => {
              try {
                const response = await fetch(`${M.API}/api/admin/logout`, {
                  method: "POST",
                  credentials: "include",
                });
                if (!response.ok) {
                  throw new Error("No se pudo cerrar la sesión.");
                }
                setAutenticado(false);
                onAuthChange(false);
              } catch (requestError) {
                setError(requestError.message || "No se pudo cerrar la sesión.");
              }
            },
          },
          "Cerrar sesión",
        ),
      ),
      error && h("div", { className: "fe", role: "alert" }, error),
      cargandoCitas
        ? h("p", { className: "lead", style: { marginTop: 16 } }, "Cargando citas…")
        : citas.length === 0
        ? h("p", { className: "lead", style: { marginTop: 16 } }, "No hay citas registradas.")
        : h(
            "div",
            { style: { marginTop: 16 } },
            citas
              .slice()
              .reverse()
              .map((cita) =>
                h(
                  "div",
                  { className: "cita", key: cita.id },
                  h(
                    "div",
                    null,
                    h("b", null, `${cita.id} · ${cita.nombre}`),
                    h("br"),
                    h(
                      "small",
                      null,
                      `${cita.fecha} ${hh(cita.hora)} · ${cita.suc} · ${bn(cita.barb)} · +591 ${cita.tel}`,
                    ),
                  ),
                  h("span", { className: `pill st-${cita.estado}` }, cita.estado),
                  h(
                    "div",
                    { className: "acts" },
                    cita.estado !== "cancelada" &&
                      h(
                        "a",
                        {
                          className: "mini",
                          target: "_blank",
                          rel: "noopener",
                          href: wa(`591${cita.tel}`, msgNeg(cita)),
                        },
                        "Pedir confirmación",
                      ),
                    cita.estado === "pendiente" &&
                      h(
                        "button",
                        {
                          type: "button",
                          className: "mini",
                          onClick: () => cambiarEstado(cita.id, "confirmada"),
                        },
                        "Confirmada",
                      ),
                    cita.estado !== "cancelada" &&
                      h(
                        "button",
                        {
                          type: "button",
                          className: "mini",
                          onClick: () => cambiarEstado(cita.id, "cancelada"),
                        },
                        "Cancelar",
                      ),
                  ),
                ),
              ),
          ),
    );
}
