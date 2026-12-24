"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

/** Header link: red line under the current page, gold line under the one being pointed at. */
export function NavLink({
  href,
  onFocus,
  children,
}: {
  href: string;
  onFocus?: () => void;
  children: ReactNode;
}) {
  const active = usePathname() === href;
  return (
    <Link
      href={href}
      onFocus={onFocus}
      aria-current={active ? "page" : undefined}
      className={cn(
        "relative py-1 transition after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:transition-transform motion-reduce:after:transition-none",
        active
          ? "text-foreground after:bg-primary"
          : // "menu" is the Products wrapper: its link stays marked while the pointer is in the open panel.
            "text-muted-foreground after:scale-x-0 after:bg-brand-gold hover:text-foreground hover:after:scale-x-100 focus-visible:text-foreground focus-visible:after:scale-x-100 group-hover/menu:text-foreground group-hover/menu:after:scale-x-100",
      )}
    >
      {children}
    </Link>
  );
}
