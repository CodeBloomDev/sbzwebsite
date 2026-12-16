"use client";

import { FileText } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

const PAGES = [{ href: "/admin/content/home", label: "Home page", icon: FileText }];

export function CmsNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Content pages" className="space-y-1">
      <p className="px-3 pb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
        Pages
      </p>
      {PAGES.map(({ href, label, icon: Icon }) => {
        const active = pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors",
              active
                ? "bg-background text-foreground shadow-sm ring-1 ring-border"
                : "text-muted-foreground hover:bg-background/60 hover:text-foreground",
            )}
          >
            <Icon className="h-4 w-4" />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
