import type { Metadata } from "next";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { requirePageUser } from "@/lib/auth/session";

import { changePasswordAction } from "../../_actions/account";
import { ActionForm } from "../../_components/action-form";
import { Field, NewPasswordFields } from "../../_components/fields";

export const metadata: Metadata = { title: "Account" };

export default async function AccountPage() {
  const user = await requirePageUser();

  return (
    <div className="max-w-lg space-y-6">
      <div className="space-y-1">
        <h1 className="text-3xl">Account</h1>
        <p className="text-sm text-muted-foreground">{user.email}</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Change password</CardTitle>
          <CardDescription>Other devices are signed out after the change.</CardDescription>
        </CardHeader>
        <CardContent>
          <ActionForm
            action={changePasswordAction}
            submitLabel="Change password"
            successMessage="Password changed."
            resetOnSuccess
          >
            <Field
              id="currentPassword"
              label="Current password"
              type="password"
              autoComplete="current-password"
              required
            />
            <NewPasswordFields label="New password" />
          </ActionForm>
        </CardContent>
      </Card>
    </div>
  );
}
