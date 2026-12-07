import { h } from "../react-runtime.js";

export function RoleSwitch({ role, onRoleChange }) {
  return h(
    "div",
    { className: "role-switch" },
    h(
      "button",
      {
        type: "button",
        className: role === "client" ? "on" : "",
        onClick: () => onRoleChange("client"),
      },
      "Cliente",
    ),
    h(
      "button",
      {
        type: "button",
        className: role === "admin" ? "on" : "",
        onClick: () => onRoleChange("admin"),
      },
      "Administrador",
    ),
  );
}
