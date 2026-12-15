import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { getCurrentUser } from "@/lib/auth/session";
import { countUsers } from "@/lib/repositories/users";

import { login } from "../_actions/auth";
import { ActionForm } from "../_components/action-form";
import { AuthCard } from "../_components/auth-card";
import { Field } from "../_components/fields";

export const metadata: Metadata = { title: "Sign in" };

export default async function LoginPage() {
  if (await getCurrentUser()) redirect("/admin");
  const needsSetup = (await countUsers()) === 0;

  return (
    <AuthCard title="Sign in" description="Use your admin panel email and password.">
      <ActionForm action={login} submitLabel="Sign in" pendingLabel="Signing in…">
        <Field id="email" label="Email" type="email" autoComplete="username" required />
        <Field
          id="password"
          label="Password"
          type="password"
          autoComplete="current-password"
          required
        />
      </ActionForm>
      {needsSetup && (
        <p className="text-sm text-muted-foreground">
          No accounts exist yet.{" "}
          <Link href="/admin/setup" className="font-medium text-foreground underline">
            Create the first admin
          </Link>
          .
        </p>
      )}
    </AuthCard>
  );
}
