import Link from "next/link";
import type { ReactNode } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { canManageUsers, ROLE_LABELS } from "@/lib/auth/roles";
import { requirePageUser } from "@/lib/auth/session";

import { logout } from "../_actions/auth";
import { AdminNav } from "../_components/admin-nav";

export default async function PanelLayout({ children }: { children: ReactNode }) {
  const user = await requirePageUser();
  const navItems = [
    { href: "/admin", label: "Dashboard" },
    { href: "/admin/content", label: "Content" },
    ...(canManageUsers(user.role) ? [{ href: "/admin/users", label: "Users" }] : []),
    { href: "/admin/account", label: "Account" },
  ];

  return (
    <>
      <header className="border-b bg-background">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-4 px-6 py-3">
          <Link href="/admin" className="text-sm font-semibold">
            Shaheb Bazaar Admin
          </Link>
          <AdminNav items={navItems} />
          <div className="ml-auto flex items-center gap-3 text-sm">
            <span className="hidden text-muted-foreground sm:inline">{user.email}</span>
            <Badge variant={user.role === "admin" ? "default" : "secondary"}>
              {ROLE_LABELS[user.role]}
            </Badge>
            <form action={logout}>
              <Button type="submit" variant="outline" size="sm">
                Sign out
              </Button>
            </form>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-6 py-8">{children}</main>
    </>
  );
}
