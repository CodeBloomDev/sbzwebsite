import type { Metadata } from "next";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { canManageUsers, ROLE_LABELS } from "@/lib/auth/roles";
import { requirePageUser } from "@/lib/auth/session";

export const metadata: Metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const user = await requirePageUser();

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-3xl">Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Signed in as {user.email} ({ROLE_LABELS[user.role]}).
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {canManageUsers(user.role) && (
          <Card>
            <CardHeader>
              <CardTitle>Users</CardTitle>
              <CardDescription>Create accounts, assign roles and reset passwords.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild>
                <Link href="/admin/users">Manage users</Link>
              </Button>
            </CardContent>
          </Card>
        )}
        <Card>
          <CardHeader>
            <CardTitle>Account</CardTitle>
            <CardDescription>Change your password.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild variant="outline">
              <Link href="/admin/account">Open account</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
