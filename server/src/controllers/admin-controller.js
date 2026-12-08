import {
  ADMIN_SETUP_ENABLED,
  clearAdminSession,
  createAdminSession,
} from "../auth/admin-session.js";
import {
  createFirstAdmin,
  getAdminSetupStatus,
  validCredentials,
  verifyAdmin,
} from "../services/admin-service.js";
import { databaseConfigured } from "../database/pool.js";

const loginAttempts = new Map();

function databaseUnavailable(res, error) {
  console.error("No se pudo acceder a los datos administrativos.", error);
  return res.status(503).json({
    error: databaseConfigured
      ? "No se pudo conectar a PostgreSQL. Revisa DATABASE_URL y ejecuta server/schema.sql o server/migrations/001_admin_account.sql."
      : "DATABASE_URL está vacío. Configura server/.env con la conexión PostgreSQL (postgresql://usuario:clave@localhost:5432/calamani) y ejecuta el esquema.",
  });
}

function recordFailedAttempt(ip) {
  const now = Date.now();
  const current = loginAttempts.get(ip);
  const next =
    current && current.resetAt > now
      ? { count: current.count + 1, resetAt: current.resetAt }
      : { count: 1, resetAt: now + 15 * 60 * 1000 };
  loginAttempts.set(ip, next);
}

export async function getSetupStatus(_req, res) {
  try {
    return res.json({
      configured: await getAdminSetupStatus(),
      setupEnabled: ADMIN_SETUP_ENABLED,
    });
  } catch (error) {
    return databaseUnavailable(res, error);
  }
}

export async function setupAdmin(req, res) {
  if (!ADMIN_SETUP_ENABLED) {
    return res.status(403).json({
      error: "El registro inicial de administrador está deshabilitado.",
    });
  }

  const { username, password } = req.body ?? {};
  if (!validCredentials(username, password)) {
    return res.status(400).json({
      error:
        "Usa un usuario de 3 a 40 caracteres (letras, números, punto, guion o guion bajo) y una contraseña de 12 a 128 caracteres.",
    });
  }

  try {
    const created = await createFirstAdmin(username, password);
    if (!created) {
      return res.status(409).json({
        error: "La cuenta administrativa ya fue creada. Inicia sesión.",
      });
    }

    loginAttempts.delete(req.ip);
    const token = createAdminSession();
    return res.status(201).json({ ok: true, token });
  } catch (error) {
    return databaseUnavailable(res, error);
  }
}

export async function loginAdmin(req, res) {
  const { username, password } = req.body ?? {};
  if (
    typeof username !== "string" ||
    typeof password !== "string" ||
    username.trim().length === 0 ||
    password.length === 0
  ) {
    return res.status(400).json({ error: "Ingresa usuario y contraseña." });
  }

  const attempt = loginAttempts.get(req.ip);
  if (attempt && attempt.resetAt > Date.now() && attempt.count >= 5) {
    return res.status(429).json({
      error: "Demasiados intentos. Espera 15 minutos e inténtalo de nuevo.",
    });
  }

  try {
    if (await verifyAdmin(username, password)) {
      loginAttempts.delete(req.ip);
      const token = createAdminSession();
      return res.json({ ok: true, token });
    }

    recordFailedAttempt(req.ip);
    return res.status(401).json({ error: "Usuario o contraseña incorrectos." });
  } catch (error) {
    return databaseUnavailable(res, error);
  }
}

export function logoutAdmin(req, res) {
  clearAdminSession(req, res);
  return res.sendStatus(204);
}
