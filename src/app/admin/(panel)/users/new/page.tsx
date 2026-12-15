import type { Metadata } from "next";
import Link from "next/link";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { requirePageAdmin } from "@/lib/auth/session";

import { createUserAction } from "../../../_actions/users";
import { ActionForm } from "../../../_components/action-form";
import { Field, NewPasswordFields, RoleField } from "../../../_components/fields";

export const metadata: Metadata = { title: "New user" };

export default async function NewUserPage() {
  await requirePageAdmin();

  return (
    <div className="max-w-lg space-y-6">
      <Link href="/admin/users" className="text-sm text-muted-foreground hover:text-foreground">
        ← Back to users
      </Link>
      <Card>
        <CardHeader>
          <CardTitle>New user</CardTitle>
        </CardHeader>
        <CardContent>
          <ActionForm action={createUserAction} submitLabel="Create user" pendingLabel="Creating…">
            <Field id="email" label="Email" type="email" autoComplete="off" required />
            <RoleField defaultValue="member" />
            <NewPasswordFields />
          </ActionForm>
        </CardContent>
      </Card>
    </div>
  );
}
