import { h } from "../react-runtime.js";
import { StatCard } from "./StatCard.js";

const STATS = [
  ["1", "Sucursal"],
  ["10", "Barberos"],
  ["9–21 h", "Horario"],
  ["21", "Tablas BD"],
];

export function StatCards() {
  return h(
    "div",
    { className: "stats" },
    STATS.map(([value, label]) =>
      h(StatCard, { key: label, value, label }),
    ),
  );
}
