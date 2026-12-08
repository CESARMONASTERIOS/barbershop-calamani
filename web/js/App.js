import { React, h, Fragment } from "./react-runtime.js";
import { TEAM } from "./model.js";
import { BranchesSection } from "./components/store/BranchesSection.js";
import { BookingSection } from "./components/store/BookingSection.js";
import { ClientAppointmentSection } from "./components/store/ClientAppointmentSection.js";
import { ServicesSection } from "./components/store/ServicesSection.js";
import { TeamSection } from "./components/store/TeamSection.js";
import { Footer } from "./components/Footer.js";
import { Hero } from "./components/Hero.js";
import { Navigation } from "./components/Navigation.js";
import { RoleSwitch } from "./components/RoleSwitch.js";
import { StatCards } from "./components/StatCards.js";
import { PhaseOneSection } from "./components/project/PhaseOneSection.js";
import { AdminProjectSections } from "./components/project/AdminProjectSections.js";

const ADMIN_NAV = [
  ["fase1", "Fase I"],
  ["servicios", "Servicios"],
  ["equipo", "Equipo"],
  ["sucursales", "Sucursales"],
  ["reservar", "Sacar cita"],
  ["modelos", "Modelos DFD"],
  ["diagramas", "Diagramas"],
  ["videos", "Videos"],
  ["fase2", "Fase II"],
  ["fase3", "Fase III"],
];

const CLIENT_NAV = [
  ["servicios", "Servicios"],
  ["equipo", "Barberos"],
  ["sucursales", "Sucursales"],
  ["reservar", "Sacar cita"],
  ["mis-citas", "Mis citas"],
];

export function AppView({ BookingController }) {
  const [role, setRole] = React.useState(
    () => (location.hash === "#admin" ? "admin" : "client"),
  );

  React.useEffect(() => {
    const syncRole = () => {
      if (location.hash === "#admin") {
        setRole("admin");
      } else if (!location.hash || location.hash === "#cliente") {
        setRole("client");
      }
    };
    window.addEventListener("hashchange", syncRole);
    return () => window.removeEventListener("hashchange", syncRole);
  }, []);

  const showAdminProject = role === "admin";
  const links = role === "client" ? CLIENT_NAV : ADMIN_NAV;

  return h(
    Fragment,
    null,
    h(Hero, { role, team: TEAM }),
    h(RoleSwitch, {
      role,
      onRoleChange: (nextRole) => {
        location.hash = nextRole === "admin" ? "#admin" : "#cliente";
        setRole(nextRole);
      },
    }),
    links.length > 0 && h(Navigation, { links }),
    h(
      "main",
      null,
      showAdminProject &&
        h(
          "p",
          { className: "lead role-admin", role: "note" },
          "Vista de presentación: el material del proyecto está disponible. La gestión de citas y los datos de clientes requieren un servidor.",
        ),
      showAdminProject && h(StatCards),
      showAdminProject && h(PhaseOneSection),
      h(
        Fragment,
        null,
        h(ServicesSection),
        h(TeamSection),
        h(BranchesSection),
        h(BookingSection, { BookingController }),
      ),
      role === "client" && h(ClientAppointmentSection),
      showAdminProject && h(AdminProjectSections),
    ),
    h(Footer, { role }),
  );
}
