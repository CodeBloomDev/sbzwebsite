import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ContactFormButton } from "./contact-form";
import { outlineButton } from "./contact-link";

export function ContactCta({ withProducts = false }: { withProducts?: boolean }) {
  return (
    <section id="contact" className="bg-cream py-20 md:py-24">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 md:flex-row md:items-center">
        <h2 className="max-w-2xl font-display text-3xl leading-tight text-balance md:text-5xl">
          Leverage our global network to optimize your supply chain.
        </h2>
        <div className="flex shrink-0 flex-col gap-3 lg:flex-row">
          {withProducts && (
            <Link href="/products" className={outlineButton}>
              See all products <ArrowUpRight size={16} />
            </Link>
          )}
          <ContactFormButton label="Start a conversation" />
        </div>
      </div>
    </section>
  );
}
