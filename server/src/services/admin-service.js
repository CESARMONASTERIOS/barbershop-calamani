import {
  randomBytes,
  scrypt as scryptCallback,
  timingSafeEqual,
} from "node:crypto";
import { db } from "../database/pool.js";

const PASSWORD_HASH_BYTES = 64;

function hashPassword(password, salt) {
  return new Promise((resolve, reject) => {
    scryptCallback(password, salt, PASSWORD_HASH_BYTES, (error, key) => {
      if (error) {
        reject(error);
      } else {
        resolve(key);
      }
    });
  });
}

export function validCredentials(username, password) {
  return (
    typeof username === "string" &&
    /^[a-zA-Z0-9._-]{3,40}$/.test(username.trim()) &&
    typeof password === "string" &&
    password.length >= 12 &&
    password.length <= 128
  );
}

export async function getAdminSetupStatus() {
  const result = await db.query(
    "SELECT EXISTS (SELECT 1 FROM admin_account) AS configured",
  );
  return result.rows[0].configured;
}

export async function createFirstAdmin(username, password) {
  const client = await db.connect();
  try {
    await client.query("BEGIN");
    await client.query("SELECT pg_advisory_xact_lock($1::bigint)", [
      728194601,
    ]);

    const existing = await client.query(
      "SELECT 1 FROM admin_account LIMIT 1",
    );
    if (existing.rowCount) {
      await client.query("ROLLBACK");
      return false;
    }

    const salt = randomBytes(16);
    const passwordHash = await hashPassword(password, salt);
    await client.query(
      `INSERT INTO admin_account (username, password_salt, password_hash)
       VALUES ($1, $2, $3)`,
      [
        username.trim().toLowerCase(),
        salt.toString("hex"),
        passwordHash.toString("hex"),
      ],
    );
    await client.query("COMMIT");
    return true;
  } catch (error) {
    await client.query("ROLLBACK").catch((rollbackError) => {
      console.error("No se pudo revertir el alta administrativa.", rollbackError);
    });
    throw error;
  } finally {
    client.release();
  }
}

export async function verifyAdmin(username, password) {
  const result = await db.query(
    `SELECT password_salt, password_hash
     FROM admin_account WHERE username = $1`,
    [username.trim().toLowerCase()],
  );
  const account = result.rows[0];
  const salt = account
    ? Buffer.from(account.password_salt, "hex")
    : Buffer.alloc(16);
  const passwordHash = await hashPassword(password, salt);
  const expectedHash = account
    ? Buffer.from(account.password_hash, "hex")
    : Buffer.alloc(PASSWORD_HASH_BYTES);
  const passwordMatches =
    expectedHash.length === passwordHash.length &&
    timingSafeEqual(expectedHash, passwordHash);

  return Boolean(account && passwordMatches);
}
