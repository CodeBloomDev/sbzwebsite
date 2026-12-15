import "server-only";

import type { PoolConnection, ResultSetHeader, RowDataPacket } from "mysql2/promise";

import type { Role } from "@/lib/auth/roles";
import { getDb } from "@/lib/db";

export type UserSummary = { id: number; email: string; role: Role; createdAt: Date };

type UserRow = RowDataPacket & { id: number; email: string; role: Role; created_at: Date };
type CountRow = RowDataPacket & { total: number };
type CredentialsRow = RowDataPacket & { id: number; password_hash: string };
type IdRoleRow = RowDataPacket & { id: number; role: Role };

function toUser(row: UserRow): UserSummary {
  return { id: row.id, email: row.email, role: row.role, createdAt: row.created_at };
}

function isDuplicateEntry(error: unknown) {
  return (error as { code?: unknown } | null)?.code === "ER_DUP_ENTRY";
}

async function inTransaction<T>(work: (connection: PoolConnection) => Promise<T>) {
  const connection = await getDb().getConnection();
  try {
    await connection.beginTransaction();
    const result = await work(connection);
    await connection.commit();
    return result;
  } catch (error) {
    await connection.rollback().catch((rollbackError: unknown) => {
      console.error("Transaction rollback failed", rollbackError);
    });
    throw error;
  } finally {
    connection.release();
  }
}

// Locks every admin row and the target row so concurrent edits can't remove the last admin.
async function lockAdminsAndTarget(connection: PoolConnection, id: number) {
  const [admins] = await connection.execute<IdRoleRow[]>(
    "SELECT id, role FROM users WHERE role = 'admin' FOR UPDATE",
  );
  const [targets] = await connection.execute<IdRoleRow[]>(
    "SELECT id, role FROM users WHERE id = ? FOR UPDATE",
    [id],
  );
  return { adminCount: admins.length, target: targets[0] ?? null };
}

export async function countUsers() {
  const [rows] = await getDb().execute<CountRow[]>("SELECT COUNT(*) AS total FROM users");
  return Number(rows[0]?.total ?? 0);
}

export async function listUsers() {
  const [rows] = await getDb().execute<UserRow[]>(
    "SELECT id, email, role, created_at FROM users ORDER BY created_at, id",
  );
  return rows.map(toUser);
}

export async function findUserById(id: number) {
  const [rows] = await getDb().execute<UserRow[]>(
    "SELECT id, email, role, created_at FROM users WHERE id = ?",
    [id],
  );
  return rows[0] ? toUser(rows[0]) : null;
}

export async function findCredentialsByEmail(email: string) {
  const [rows] = await getDb().execute<CredentialsRow[]>(
    "SELECT id, password_hash FROM users WHERE email = ?",
    [email],
  );
  return rows[0] ? { id: rows[0].id, passwordHash: rows[0].password_hash } : null;
}

export async function findPasswordHashById(id: number) {
  const [rows] = await getDb().execute<CredentialsRow[]>(
    "SELECT id, password_hash FROM users WHERE id = ?",
    [id],
  );
  return rows[0]?.password_hash ?? null;
}

export async function createUser(input: {
  email: string;
  passwordHash: string;
  role: Role;
}): Promise<{ status: "created"; id: number } | { status: "duplicate" }> {
  try {
    const [result] = await getDb().execute<ResultSetHeader>(
      "INSERT INTO users (email, password_hash, role) VALUES (?, ?, ?)",
      [input.email, input.passwordHash, input.role],
    );
    return { status: "created", id: result.insertId };
  } catch (error) {
    if (isDuplicateEntry(error)) return { status: "duplicate" };
    throw error;
  }
}

// Inserts only while the table is empty, so the setup page can create exactly one first admin.
export async function createFirstAdmin(email: string, passwordHash: string) {
  const [result] = await getDb().execute<ResultSetHeader>(
    `INSERT INTO users (email, password_hash, role)
     SELECT ?, ?, 'admin' FROM DUAL WHERE NOT EXISTS (SELECT 1 FROM users)`,
    [email, passwordHash],
  );
  return result.affectedRows === 1 ? result.insertId : null;
}

export async function updateUser(
  id: number,
  input: { email: string; role: Role },
): Promise<"updated" | "not_found" | "duplicate" | "last_admin"> {
  return inTransaction(async (connection) => {
    const { adminCount, target } = await lockAdminsAndTarget(connection, id);
    if (!target) return "not_found";
    if (target.role === "admin" && input.role !== "admin" && adminCount <= 1) return "last_admin";

    try {
      await connection.execute("UPDATE users SET email = ?, role = ? WHERE id = ?", [
        input.email,
        input.role,
        id,
      ]);
    } catch (error) {
      if (isDuplicateEntry(error)) return "duplicate";
      throw error;
    }
    return "updated";
  });
}

export async function updateUserPassword(id: number, passwordHash: string) {
  const [result] = await getDb().execute<ResultSetHeader>(
    "UPDATE users SET password_hash = ? WHERE id = ?",
    [passwordHash, id],
  );
  return result.affectedRows === 1;
}

export async function deleteUser(id: number): Promise<"deleted" | "not_found" | "last_admin"> {
  return inTransaction(async (connection) => {
    const { adminCount, target } = await lockAdminsAndTarget(connection, id);
    if (!target) return "not_found";
    if (target.role === "admin" && adminCount <= 1) return "last_admin";

    await connection.execute("DELETE FROM users WHERE id = ?", [id]);
    return "deleted";
  });
}
