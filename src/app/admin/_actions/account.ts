"use server";

import { fail, ok, type ActionResult } from "@/lib/action-result";
import { hashPassword, verifyPassword } from "@/lib/auth/password";
import { changePasswordSchema, firstIssue } from "@/lib/auth/schemas";
import { authorizeAction, currentSessionHash } from "@/lib/auth/session";
import { deleteUserSessions } from "@/lib/repositories/sessions";
import { findPasswordHashById, updateUserPassword } from "@/lib/repositories/users";

export async function changePasswordAction(
  _state: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const auth = await authorizeAction();
  if (!auth.user) return fail(auth.error);

  const parsed = changePasswordSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return fail(firstIssue(parsed.error));

  try {
    const storedHash = await findPasswordHashById(auth.user.id);
    if (!storedHash || !(await verifyPassword(parsed.data.currentPassword, storedHash))) {
      return fail("Your current password is incorrect.");
    }
    await updateUserPassword(auth.user.id, await hashPassword(parsed.data.password));
    await deleteUserSessions(auth.user.id, await currentSessionHash());
  } catch (error) {
    console.error("Change password failed", error);
    return fail("Your password could not be changed. Try again later.");
  }

  return ok(null);
}
