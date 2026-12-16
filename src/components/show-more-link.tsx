import type { ComponentProps } from "react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function ShowMoreLink({
  href,
  className,
}: Pick<ComponentProps<typeof Link>, "href" | "className">) {
  return (
    <Link
      href={href}
      className={`group flex flex-col items-center gap-3 text-muted-foreground transition hover:text-primary ${className}`}
    >
      <span className="flex h-14 w-14 items-center justify-center rounded-full border transition group-hover:border-primary">
        <ArrowRight className="h-5 w-5" />
      </span>
      Show more
    </Link>
  );
}
