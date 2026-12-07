import { db } from "../database/pool.js";
import { sendWhatsAppMessage } from "../services/whatsapp-service.js";

export async function createReservation(req, res) {
  const { id, nombre, ci, tel, fecha, hora, barb, barbero, serv } = req.body ?? {};
  if (
    typeof id !== "string" ||
    !/^[A-Za-z0-9-]{1,10}$/.test(id) ||
    !/^[67]\d{7}$/.test(tel) ||
    !/^\d{6,9}$/.test(ci) ||
    typeof nombre !== "string" ||
    !nombre.trim() ||
    typeof fecha !== "string" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(fecha) ||
    !/^\d{1,2}$/.test(String(hora)) ||
    !Number.isInteger(Number(barb)) ||
    typeof barbero !== "string" ||
    typeof serv !== "string"
  ) {
    return res.status(400).json({ error: "Datos de reserva inválidos." });
  }

  const client = await db.connect().catch((error) => {
    console.error("No se pudo conectar para guardar la reserva.", error);
    return null;
  });
  if (!client) {
    return res.status(503).json({ error: "No se pudo conectar a la base de datos." });
  }

  let reservationSaved = false;
  try {
    await client.query("BEGIN");
    const customer = await client.query(
      `INSERT INTO cliente(nombre, ci, telefono) VALUES($1, $2, $3)
       ON CONFLICT (ci) DO UPDATE SET telefono = EXCLUDED.telefono
       RETURNING id_cliente`,
      [nombre.trim(), ci, tel],
    );
    await client.query(
      `INSERT INTO cita_reserva(codigo, id_cliente, id_barbero, servicio, fecha, hora)
       VALUES($1, $2, $3, $4, $5, $6)`,
      [
        id,
        customer.rows[0].id_cliente,
        Number(barb),
        serv,
        fecha,
        `${String(hora).padStart(2, "0")}:00`,
      ],
    );
    await client.query("COMMIT");
    reservationSaved = true;
  } catch (error) {
    await client.query("ROLLBACK").catch((rollbackError) => {
      console.error("No se pudo revertir la reserva.", rollbackError);
    });
    console.error("No se pudo guardar la reserva.", error);
    return res.status(500).json({ error: "No se pudo guardar la reserva." });
  } finally {
    client.release();
  }

  if (!reservationSaved) {
    return res.status(500).json({ error: "No se pudo guardar la reserva." });
  }

  let notificationSent = false;
  try {
    const hour = `${String(hora).padStart(2, "0")}:00`;
    notificationSent = await sendWhatsAppMessage(tel, [
      nombre.trim(),
      fecha,
      hour,
      barbero,
      id,
    ]);
  } catch (error) {
    console.error("No se pudo enviar la notificación de WhatsApp.", error);
  }

  try {
    await db.query(
      "INSERT INTO notificacion_whatsapp(codigo, estado) VALUES($1, $2)",
      [id, notificationSent ? "enviado" : "error"],
    );
  } catch (error) {
    console.error("No se pudo guardar el estado de WhatsApp.", error);
  }

  return res.status(notificationSent ? 201 : 202).json({
    ok: true,
    whatsapp: notificationSent ? "enviado" : "error",
  });
}

export async function lookupReservation(req, res) {
  const codigo = String(req.params.codigo ?? "").trim().toUpperCase();
  const ci = String(req.query.ci ?? "").trim();
  if (!/^[A-Z0-9-]{1,10}$/.test(codigo) || !/^\d{6,9}$/.test(ci)) {
    return res.status(400).json({
      error: "Código de reserva o cédula inválidos.",
    });
  }

  try {
    const result = await db.query(
      `SELECT c.codigo, cl.nombre, c.servicio AS serv,
              to_char(c.fecha, 'YYYY-MM-DD') AS fecha,
              to_char(c.hora, 'HH24:MI') AS hora,
              c.id_barbero AS barb, c.estado
       FROM cita_reserva c
       JOIN cliente cl ON cl.id_cliente = c.id_cliente
       WHERE c.codigo = $1 AND cl.ci = $2`,
      [codigo, ci],
    );
    if (result.rowCount === 0) {
      return res.status(404).json({
        error: "No encontramos una cita con ese código y cédula.",
      });
    }
    return res.json({ cita: result.rows[0] });
  } catch (error) {
    console.error("No se pudo consultar la cita por código y cédula.", error);
    return res.status(500).json({ error: "No se pudo consultar la cita." });
  }
}
