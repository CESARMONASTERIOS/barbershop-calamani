import { randomBytes } from "node:crypto";

export const SESSION_COOKIE = "bc_admin_session";
export const SESSION_TTL_MS = 8 * 60 * 60 * 1000;
export const ADMIN_SETUP_ENABLED =
  process.env.NODE_ENV !== "production" ||
  process.env.ADMIN_SETUP_ENABLED === "true";

const adminSessions = new Map();
const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/",
};

function readSessionToken(req) {
  const authorization = req.headers.authorization;
  const bearerToken =
    typeof authorization === "string"
      ? authorization.match(/^Bearer ([a-f0-9]{64})$/i)?.[1]
      : undefined;
  if (bearerToken) return bearerToken;

  const sessionCookie = req.headers.cookie
    ?.split(";")
    .map((cookie) => cookie.trim())
    .find((cookie) => cookie.startsWith(`${SESSION_COOKIE}=`));

  return sessionCookie?.slice(SESSION_COOKIE.length + 1);
}

export function createAdminSession() {
  const token = randomBytes(32).toString("hex");
  adminSessions.set(token, Date.now() + SESSION_TTL_MS);
  return token;
}

export function clearAdminSession(req, res) {
  const token = readSessionToken(req);
  if (token) adminSessions.delete(token);
  res.clearCookie(SESSION_COOKIE, cookieOptions);
}

export function requireAdmin(req, res, next) {
  const token = readSessionToken(req);
  const expiresAt = token ? adminSessions.get(token) : undefined;

  if (!token || !expiresAt || expiresAt <= Date.now()) {
    if (token) adminSessions.delete(token);
    res.status(401).json({ error: "Inicia sesión como administrador." });
    return;
  }

  next();
}
