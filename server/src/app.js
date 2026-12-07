import cors from "cors";
import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import adminRoutes from "./routes/admin-routes.js";
import reservationRoutes from "./routes/reservation-routes.js";
import webhookRoutes from "./routes/webhook-routes.js";

const webDirectory = fileURLToPath(new URL("../../web", import.meta.url));

export function createApp() {
  const app = express();
  app.use(
    cors({
      origin: process.env.FRONTEND_ORIGIN || false,
      credentials: true,
    }),
  );
  app.use(express.json({ limit: "32kb" }));
  app.use("/api/admin", adminRoutes);
  app.use("/api/reservas", reservationRoutes);
  app.use("/webhook", webhookRoutes);
  app.use(express.static(path.resolve(webDirectory)));

  return app;
}
