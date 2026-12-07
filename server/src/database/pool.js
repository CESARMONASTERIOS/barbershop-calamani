import pg from "pg";

const { Pool } = pg;

export const databaseConfigured = Boolean(process.env.DATABASE_URL?.trim());

export const db = new Pool({
  connectionString: process.env.DATABASE_URL,
});
