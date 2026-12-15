import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { requirePageAdmin } from "@/lib/auth/session";
import { findUserById } from "@/lib/repositories/users";

import {
  deleteUserAction,
  resetUserPasswordAction,
  updateUserAction,
} from "../../../_actions/users";
import { ActionForm } from "../../../_components/action-form";
import { Field, NewPasswordFields, RoleField } from "../../../_components/fields";

export const metadata: Metadata = { title: "Edit user" };

export default async function EditUserPage({ params }: { params: Promise<{ id: string }> }) {
  const currentUser = await requirePageAdmin();
  const id = Number((await params).id);
  if (!Number.isSafeInteger(id) || id < 1) notFound();
  const user = await findUserById(id);
  if (!user) notFound();
  const isSelf = user.id === currentUser.id;

  return (
    <div className="max-w-lg space-y-6">
      <Link href="/admin/users" className="text-sm text-muted-foreground hover:text-foreground">
        ← Back to users
      </Link>
      <Card>
        <CardHeader>
          <CardTitle>{user.email}</CardTitle>
          <CardDescription>Update the email address and role.</CardDescription>
        </CardHeader>
        <CardContent>
          <ActionForm
            action={updateUserAction.bind(null, user.id)}
            submitLabel="Save changes"
            successMessage="Changes saved."
          >
            <Field
              id="email"
              label="Email"
              type="email"
              autoComplete="off"
              defaultValue={user.email}
              required
            />
            <RoleField defaultValue={user.role} locked={isSelf} />
          </ActionForm>
        </CardContent>
      </Card>
      {isSelf ? (
        <p className="text-sm text-muted-foreground">
          Change your own password from the{" "}
          <Link href="/admin/account" className="font-medium text-foreground underline">
            Account
          </Link>{" "}
          page. You can't delete your own account.
        </p>
      ) : (
        <>
          <Card>
            <CardHeader>
              <CardTitle>Reset password</CardTitle>
              <CardDescription>The user is signed out of every device.</CardDescription>
            </CardHeader>
            <CardContent>
              <ActionForm
                action={resetUserPasswordAction.bind(null, user.id)}
                submitLabel="Reset password"
                successMessage="Password reset."
                resetOnSuccess
              >
                <NewPasswordFields label="New password" />
              </ActionForm>
            </CardContent>
          </Card>
          <Card className="border-destructive/40">
            <CardHeader>
              <CardTitle>Delete user</CardTitle>
              <CardDescription>This removes the account and its sessions.</CardDescription>
            </CardHeader>
            <CardContent>
              <ActionForm
                action={deleteUserAction.bind(null, user.id)}
                submitLabel="Delete user"
                pendingLabel="Deleting…"
                confirmMessage={`Delete ${user.email}? This can't be undone.`}
                variant="destructive"
              />
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
