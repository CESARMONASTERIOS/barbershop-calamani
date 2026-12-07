import { db } from "../database/pool.js";

export function verifyWhatsAppWebhook(req, res) {
  const verifyToken = process.env.WA_VERIFY_TOKEN;
  if (
    verifyToken &&
    req.query["hub.verify_token"] === verifyToken &&
    req.query["hub.challenge"]
  ) {
    return res.send(req.query["hub.challenge"]);
  }
  return res.sendStatus(403);
}

export async function receiveWhatsAppMessage(req, res) {
  const message = req.body?.entry?.[0]?.changes?.[0]?.value?.messages?.[0];
  const text = (message?.text?.body ?? "").trim().toUpperCase();
  if (message && ["SÍ", "SI", "NO"].includes(text)) {
    try {
      await db.query(
        `UPDATE cita_reserva SET estado = $1
         WHERE estado = 'pendiente'
           AND id_cliente IN (
             SELECT id_cliente FROM cliente WHERE telefono = $2
           )`,
        [
          text === "NO" ? "cancelada" : "confirmada",
          String(message.from).slice(3),
        ],
      );
    } catch (error) {
      console.error("No se pudo actualizar la cita desde WhatsApp.", error);
      return res.sendStatus(500);
    }
  }
  return res.sendStatus(200);
}
