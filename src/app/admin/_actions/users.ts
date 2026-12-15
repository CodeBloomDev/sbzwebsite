"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { fail, ok, type ActionResult } from "@/lib/action-result";
import { hashPassword } from "@/lib/auth/password";
import { canManageUsers } from "@/lib/auth/roles";
import {
  createUserSchema,
  firstIssue,
  resetPasswordSchema,
  updateUserSchema,
  userIdSchema,
} from "@/lib/auth/schemas";
import { authorizeAction } from "@/lib/auth/session";
import { deleteUserSessions } from "@/lib/repositories/sessions";
import { createUser, deleteUser, updateUser, updateUserPassword } from "@/lib/repositories/users";

const UNAVAILABLE = "The change could not be saved. Try again later.";

function authorizeUserManager() {
  return authorizeAction((user) => canManageUsers(user.role));
}

export async function createUserAction(
  _state: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const auth = await authorizeUserManager();
  if (!auth.user) return fail(auth.error);

  const parsed = createUserSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return fail(firstIssue(parsed.error));

  try {
    const result = await createUser({
      email: parsed.data.email,
      role: parsed.data.role,
      passwordHash: await hashPassword(parsed.data.password),
    });
    if (result.status === "duplicate") return fail("A user with that email already exists.");
  } catch (error) {
    console.error("Create user failed", error);
    return fail(UNAVAILABLE);
  }

  revalidatePath("/admin/users");
  redirect("/admin/users");
}

export async function updateUserAction(
  userId: number,
  _state: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const auth = await authorizeUserManager();
  if (!auth.user) return fail(auth.error);

  const id = userIdSchema.safeParse(userId);
  const parsed = updateUserSchema.safeParse(Object.fromEntries(formData));
  if (!id.success) return fail("User not found.");
  if (!parsed.success) return fail(firstIssue(parsed.error));
  if (id.data === auth.user.id && parsed.data.role !== auth.user.role) {
    return fail("You can't change your own role.");
  }

  try {
    const result = await updateUser(id.data, parsed.data);
    if (result === "not_found") return fail("User not found.");
    if (result === "duplicate") return fail("A user with that email already exists.");
    if (result === "last_admin") return fail("At least one admin must remain.");
  } catch (error) {
    console.error("Update user failed", error);
    return fail(UNAVAILABLE);
  }

  revalidatePath("/admin/users");
  revalidatePath("/admin", "layout");
  return ok(null);
}

export async function resetUserPasswordAction(
  userId: number,
  _state: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const auth = await authorizeUserManager();
  if (!auth.user) return fail(auth.error);

  const id = userIdSchema.safeParse(userId);
  const parsed = resetPasswordSchema.safeParse(Object.fromEntries(formData));
  if (!id.success) return fail("User not found.");
  if (!parsed.success) return fail(firstIssue(parsed.error));
  if (id.data === auth.user.id) return fail("Change your own password from the Account page.");

  try {
    if (!(await updateUserPassword(id.data, await hashPassword(parsed.data.password)))) {
      return fail("User not found.");
    }
    await deleteUserSessions(id.data);
  } catch (error) {
    console.error("Reset password failed", error);
    return fail(UNAVAILABLE);
  }

  return ok(null);
}

export async function deleteUserAction(
  userId: number,
  _state: ActionResult | null,
  _formData: FormData,
): Promise<ActionResult> {
  const auth = await authorizeUserManager();
  if (!auth.user) return fail(auth.error);

  const id = userIdSchema.safeParse(userId);
  if (!id.success) return fail("User not found.");
  if (id.data === auth.user.id) return fail("You can't delete your own account.");

  try {
    const result = await deleteUser(id.data);
    if (result === "not_found") return fail("User not found.");
    if (result === "last_admin") return fail("At least one admin must remain.");
  } catch (error) {
    console.error("Delete user failed", error);
    return fail(UNAVAILABLE);
  }

  revalidatePath("/admin/users");
  redirect("/admin/users");
}
