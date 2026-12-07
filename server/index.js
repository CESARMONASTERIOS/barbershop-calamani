import "dotenv/config";
import { createApp } from "./src/app.js";
import { db } from "./src/database/pool.js";

const port = Number(process.env.PORT ?? 3000);
const app = createApp();

const server = app.listen(port, () => {
  console.log(`BarberShop Calamani disponible en http://localhost:${port}`);
});

server.on("error", (error) => {
  if (error.code === "EADDRINUSE") {
    console.error(
      `No se puede iniciar: el puerto ${port} ya está ocupado. Detén el proceso que lo usa o configura PORT.`,
    );
  } else {
    console.error("No se pudo iniciar el servidor HTTP.", error);
  }
  db.end().catch((databaseError) => {
    console.error("No se pudo cerrar el pool de PostgreSQL.", databaseError);
  });
  process.exitCode = 1;
});

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => {
    server.close(() => {
      db.end()
        .then(() => {
          console.log("Servidor HTTP detenido.");
          process.exit(0);
        })
        .catch((error) => {
          console.error("No se pudo cerrar el pool de PostgreSQL.", error);
          process.exitCode = 1;
        });
    });
  });
}
