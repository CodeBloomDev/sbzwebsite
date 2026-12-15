import "server-only";

import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";

import { createSession, deleteSession, findSessionUser } from "@/lib/repositories/sessions";

import { canManageUsers, type Role } from "./roles";

const COOKIE_NAME = "sb_session";
const SESSION_TTL_SECONDS = 7 * 24 * 60 * 60;
const TOKEN_PATTERN = /^[A-Za-z0-9_-]{43}$/;

const cookieOptions = {
  httpOnly: true,
  secure: true,
  sameSite: "lax",
  path: "/admin",
} as const;

export type SessionUser = { id: number; email: string; role: Role };

function hashToken(token: string) {
  return createHash("sha256").update(token).digest();
}

export async function currentSessionHash() {
  const token = (await cookies()).get(COOKIE_NAME)?.value;
  return token && TOKEN_PATTERN.test(token) ? hashToken(token) : null;
}

export async function startSession(userId: number) {
  const token = randomBytes(32).toString("base64url");
  await createSession(hashToken(token), userId, SESSION_TTL_SECONDS);
  (await cookies()).set(COOKIE_NAME, token, { ...cookieOptions, maxAge: SESSION_TTL_SECONDS });
}

export async function endSession() {
  const tokenHash = await currentSessionHash();
  (await cookies()).set(COOKIE_NAME, "", { ...cookieOptions, maxAge: 0 });
  if (tokenHash) await deleteSession(tokenHash);
}

export const getCurrentUser = cache(async (): Promise<SessionUser | null> => {
  const tokenHash = await currentSessionHash();
  return tokenHash ? findSessionUser(tokenHash) : null;
});

export async function requirePageUser() {
  const user = await getCurrentUser();
  if (!user) redirect("/admin/login");
  return user;
}

export async function requirePageAdmin() {
  const user = await requirePageUser();
  if (!canManageUsers(user.role)) redirect("/admin");
  return user;
}

export async function authorizeAction(
  isAllowed: (user: SessionUser) => boolean = () => true,
): Promise<{ user: SessionUser; error: null } | { user: null; error: string }> {
  const user = await getCurrentUser();
  if (!user) return { user: null, error: "Your session has expired. Sign in again." };
  if (!isAllowed(user)) return { user: null, error: "You don't have permission to do that." };
  return { user, error: null };
}
