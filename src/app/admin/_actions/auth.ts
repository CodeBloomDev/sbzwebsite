"use server";

import { createHash, timingSafeEqual } from "node:crypto";
import { redirect } from "next/navigation";

import { fail, type ActionResult } from "@/lib/action-result";
import { hashPassword, verifyDummyPassword, verifyPassword } from "@/lib/auth/password";
import { firstIssue, loginSchema, setupSchema } from "@/lib/auth/schemas";
import { endSession, startSession } from "@/lib/auth/session";
import { deleteExpiredSessions } from "@/lib/repositories/sessions";
import { createFirstAdmin, findCredentialsByEmail } from "@/lib/repositories/users";

const SETUP_TOKEN_MIN_LENGTH = 24;

function tokensMatch(provided: string, expected: string) {
  const digest = (value: string) => createHash("sha256").update(value).digest();
  return timingSafeEqual(digest(provided), digest(expected));
}

export async function login(
  _state: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const parsed = loginSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return fail("Enter a valid email and password.");
  const { email, password } = parsed.data;

  try {
    const credentials = await findCredentialsByEmail(email);
    if (!credentials) {
      await verifyDummyPassword(password);
      return fail("Invalid email or password.");
    }
    if (!(await verifyPassword(password, credentials.passwordHash))) {
      return fail("Invalid email or password.");
    }
    await deleteExpiredSessions();
    await startSession(credentials.id);
  } catch (error) {
    console.error("Sign-in failed", error);
    return fail("Sign-in is unavailable right now. Try again later.");
  }

  redirect("/admin");
}

export async function setupFirstAdmin(
  _state: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const expectedToken = process.env.ADMIN_SETUP_TOKEN;
  if (!expectedToken || expectedToken.length < SETUP_TOKEN_MIN_LENGTH) {
    return fail("Setup is disabled on this server.");
  }

  const parsed = setupSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return fail(firstIssue(parsed.error));
  if (!tokensMatch(parsed.data.token, expectedToken)) return fail("The setup token is incorrect.");

  try {
    const userId = await createFirstAdmin(
      parsed.data.email,
      await hashPassword(parsed.data.password),
    );
    if (userId === null) return fail("Setup is already complete. Sign in instead.");
    await startSession(userId);
  } catch (error) {
    console.error("First admin setup failed", error);
    return fail("Setup failed. Try again later.");
  }

  redirect("/admin");
}

export async function logout() {
  try {
    await endSession();
  } catch (error) {
    console.error("Sign-out cleanup failed", error);
  }
  redirect("/admin/login");
}
