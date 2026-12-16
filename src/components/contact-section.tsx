import type { ReactNode } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { ContactFormButton } from "./contact-form";

export function ContactSection() {
  return (
    <section id="contact" className="bg-[color:var(--cream)] py-28">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 md:grid-cols-12 md:items-center">
        <div className="md:col-span-5">
          <div className="text-xs uppercase tracking-[0.3em] text-primary">— Get in Touch</div>
          <h2 className="mt-5 font-display text-4xl leading-tight md:text-5xl">
            Leverage our global network to optimize your supply chain.
          </h2>
        </div>

        <div className="md:col-span-7">
          <div className="rounded-sm border border-border bg-background p-5 sm:p-10">
            <OfficeDetails />
            <div className="mt-10">
              <ContactFormButton label="Start a conversation" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export const officeAddress =
  "6th Floor, The Meydan Hotel, Grandstand Building,\nMeydan Road, Nad Al Sheba, Dubai 238784";
export const officeEmail = "supply.chain@shahebbz.com";

export function OfficeDetails({ addressFirst = false }: { addressFirst?: boolean }) {
  const address = (
    <ContactRow
      icon={<MapPin className="h-4 w-4" />}
      label="Registered Office"
      value={`${officeAddress}, U.A.E.`}
    />
  );
  return (
    <div className="space-y-7">
      {addressFirst && address}
      <ContactRow
        icon={<Mail className="h-4 w-4" />}
        label="Email"
        value={officeEmail}
        href={`mailto:${officeEmail}`}
      />
      <ContactRow
        icon={<Phone className="h-4 w-4" />}
        label="Mobile · Dubai"
        value="+971 50 308 2311"
        href="tel:+971503082311"
      />
      {!addressFirst && address}
    </div>
  );
}

function ContactRow({
  icon,
  label,
  value,
  href,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  const inner = (
    <div className="flex items-start gap-3 sm:gap-5">
      <div className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
        {icon}
      </div>
      <div>
        <div className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">{label}</div>
        <div className="mt-1 whitespace-pre-line wrap-anywhere font-display text-xl">{value}</div>
      </div>
    </div>
  );
  return href ? (
    <a href={href} className="block transition hover:text-primary">
      {inner}
    </a>
  ) : (
    inner
  );
}
