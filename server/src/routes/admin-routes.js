import { Router } from "express";
import {
  getSetupStatus,
  loginAdmin,
  logoutAdmin,
  setupAdmin,
} from "../controllers/admin-controller.js";
import { requireAdmin } from "../auth/admin-session.js";
import { db } from "../database/pool.js";

const router = Router();

router.get("/setup-status", getSetupStatus);
router.post("/setup", setupAdmin);
router.post("/login", loginAdmin);
router.get("/session", requireAdmin, (_req, res) => {
  res.json({ authenticated: true });
});
router.post("/logout", logoutAdmin);

router.get("/reservas", requireAdmin, async (_req, res) => {
  try {
    const result = await db.query(
      `SELECT c.codigo AS id, cl.nombre, cl.ci, cl.telefono AS tel,
              c.id_barbero AS barb, c.servicio AS serv,
              to_char(c.fecha, 'YYYY-MM-DD') AS fecha,
              to_char(c.hora, 'HH24:MI') AS hora, c.estado
       FROM cita_reserva c
       JOIN cliente cl ON cl.id_cliente = c.id_cliente
       ORDER BY c.fecha DESC, c.hora DESC, c.id_reserva DESC`,
    );
    return res.json({ citas: result.rows });
  } catch (error) {
    console.error("No se pudieron cargar las reservas administrativas.", error);
    return res.status(500).json({ error: "No se pudieron cargar las citas." });
  }
});

router.patch("/reservas/:codigo", requireAdmin, async (req, res) => {
  const codigo = String(req.params.codigo ?? "").trim().toUpperCase();
  const estado = String(req.body?.estado ?? "").trim();

  if (!/^[A-Z0-9-]{1,10}$/.test(codigo)) {
    return res.status(400).json({ error: "Código de reserva inválido." });
  }
  if (!["pendiente", "confirmada", "cancelada"].includes(estado)) {
    return res.status(400).json({ error: "Estado de cita inválido." });
  }

  try {
    const result = await db.query(
      `UPDATE cita_reserva SET estado = $1
       WHERE codigo = $2
       RETURNING codigo`,
      [estado, codigo],
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ error: "No encontramos esa cita." });
    }
    return res.json({ ok: true, estado });
  } catch (error) {
    console.error("No se pudo actualizar la reserva.", error);
    return res.status(500).json({ error: "No se pudo actualizar la cita." });
  }
});

export default router;
