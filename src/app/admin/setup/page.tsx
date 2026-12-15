import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { connection } from "next/server";

import { countUsers } from "@/lib/repositories/users";

import { setupFirstAdmin } from "../_actions/auth";
import { ActionForm } from "../_components/action-form";
import { AuthCard } from "../_components/auth-card";
import { Field, NewPasswordFields } from "../_components/fields";

export const metadata: Metadata = { title: "First-time setup" };

export default async function SetupPage() {
  await connection();
  if ((await countUsers()) > 0) redirect("/admin/login");
  const enabled = (process.env.ADMIN_SETUP_TOKEN?.length ?? 0) >= 24;

  return (
    <AuthCard
      title="Create the first admin"
      description="This page works only while no accounts exist."
    >
      {enabled ? (
        <ActionForm action={setupFirstAdmin} submitLabel="Create admin" pendingLabel="Creating…">
          <Field
            id="token"
            label="Setup token"
            type="password"
            autoComplete="off"
            required
            hint="The ADMIN_SETUP_TOKEN value from the server environment."
          />
          <Field id="email" label="Email" type="email" autoComplete="username" required />
          <NewPasswordFields />
        </ActionForm>
      ) : (
        <p className="text-sm text-muted-foreground">
          Setup is disabled. Set ADMIN_SETUP_TOKEN to a random value of at least 24 characters in
          the server environment, restart the app, and reload this page.
        </p>
      )}
    </AuthCard>
  );
}
