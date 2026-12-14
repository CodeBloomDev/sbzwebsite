import "server-only";

import { createPool, type Pool } from "mysql2/promise";

const globalDb = globalThis as typeof globalThis & { shahebBazaarPool?: Pool };

export function getDb(): Pool {
  if (globalDb.shahebBazaarPool) return globalDb.shahebBazaarPool;

  const { DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME, DB_CONNECTION_LIMIT } = process.env;
  if (!DB_HOST || !DB_USER || !DB_NAME || DB_PASSWORD === undefined) {
    throw new Error("Set DB_HOST, DB_USER, DB_PASSWORD, and DB_NAME.");
  }

  const port = Number(DB_PORT ?? 3306);
  const connectionLimit = Number(DB_CONNECTION_LIMIT ?? 3);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("DB_PORT must be an integer between 1 and 65535.");
  }
  if (!Number.isSafeInteger(connectionLimit) || connectionLimit < 1) {
    throw new Error("DB_CONNECTION_LIMIT must be a positive integer.");
  }

  globalDb.shahebBazaarPool = createPool({
    host: DB_HOST,
    port,
    user: DB_USER,
    password: DB_PASSWORD,
    database: DB_NAME,
    charset: "utf8mb4",
    connectionLimit,
    waitForConnections: true,
    queueLimit: 20,
  });
  return globalDb.shahebBazaarPool;
}
