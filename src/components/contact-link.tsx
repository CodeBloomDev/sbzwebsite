import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export const contactButton =
  "inline-flex cursor-pointer items-center justify-center gap-2 rounded-sm bg-primary px-6 py-3 text-sm font-medium uppercase tracking-wider text-primary-foreground transition hover:opacity-90";

export const outlineButton = cn(
  contactButton,
  "border border-primary bg-transparent text-primary hover:bg-primary hover:text-primary-foreground hover:opacity-100",
);

export function ContactLink() {
  return (
    <Link href="/contact" className={contactButton}>
      Request a Quote <ArrowUpRight size={16} />
    </Link>
  );
}
