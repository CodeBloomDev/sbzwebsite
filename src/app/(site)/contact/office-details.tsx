import type { ReactNode } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { officeAddress, officeEmail, officePhone, officePhoneHref } from "@/lib/company";

export function OfficeDetails() {
  return (
    <div className="space-y-7">
      <ContactRow
        icon={<MapPin className="h-4 w-4" />}
        label="Registered Office"
        value={`${officeAddress}, U.A.E.`}
      />
      <ContactRow
        icon={<Mail className="h-4 w-4" />}
        label="Email"
        value={officeEmail}
        href={`mailto:${officeEmail}`}
      />
      <ContactRow
        icon={<Phone className="h-4 w-4" />}
        label="Mobile · Dubai"
        value={officePhone}
        href={officePhoneHref}
      />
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
