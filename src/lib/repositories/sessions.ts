import "server-only";

import type { RowDataPacket } from "mysql2/promise";

import { isRole, type Role } from "@/lib/auth/roles";
import { getDb } from "@/lib/db";

type SessionUserRow = RowDataPacket & { id: number; email: string; role: string };

export async function createSession(tokenHash: Buffer, userId: number, ttlSeconds: number) {
  await getDb().execute(
    "INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, DATE_ADD(CURRENT_TIMESTAMP, INTERVAL ? SECOND))",
    [tokenHash, userId, ttlSeconds],
  );
}

export async function findSessionUser(
  tokenHash: Buffer,
): Promise<{ id: number; email: string; role: Role } | null> {
  const [rows] = await getDb().execute<SessionUserRow[]>(
    `SELECT u.id, u.email, u.role
       FROM sessions s
       JOIN users u ON u.id = s.user_id
      WHERE s.token_hash = ? AND s.expires_at > CURRENT_TIMESTAMP`,
    [tokenHash],
  );
  const row = rows[0];
  if (!row || !isRole(row.role)) return null;
  return { id: row.id, email: row.email, role: row.role };
}

export async function deleteSession(tokenHash: Buffer) {
  await getDb().execute("DELETE FROM sessions WHERE token_hash = ?", [tokenHash]);
}

export async function deleteUserSessions(userId: number, keepTokenHash?: Buffer | null) {
  if (keepTokenHash) {
    await getDb().execute("DELETE FROM sessions WHERE user_id = ? AND token_hash <> ?", [
      userId,
      keepTokenHash,
    ]);
  } else {
    await getDb().execute("DELETE FROM sessions WHERE user_id = ?", [userId]);
  }
}

export async function deleteExpiredSessions() {
  await getDb().execute("DELETE FROM sessions WHERE expires_at <= CURRENT_TIMESTAMP");
}
