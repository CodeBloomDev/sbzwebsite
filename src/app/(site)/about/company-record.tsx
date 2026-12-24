import mark from "@/assets/logo/shaheb-bazaar_mark.svg";
import { companyName, officeAddress } from "@/lib/company";

const details = [
  { label: "Company", value: companyName, span: "md:col-span-6" },
  { label: "Business type", value: "Trading Firm", span: "md:col-span-3" },
  { label: "Business language", value: "English", span: "md:col-span-3" },
  {
    label: "Registered office",
    value: `${officeAddress}, United Arab Emirates`,
    span: "md:col-span-9",
  },
];

/** Company facts laid out like a shipping document, closed with a stamp. */
export function CompanyRecord() {
  return (
    <div className="mt-28 border-2 border-foreground bg-cream">
      <h3 className="border-b-2 border-foreground p-5 text-3xl md:px-8 md:py-6 md:text-4xl">
        Company information
      </h3>
      <dl className="grid gap-px bg-foreground md:grid-cols-12">
        {details.map(({ label, value, span }) => (
          <div key={label} className={`bg-cream p-5 md:px-8 md:py-6 ${span}`}>
            <dt className="text-sm text-muted-foreground">{label}</dt>
            <dd className="mt-2 whitespace-pre-line font-display text-xl md:text-2xl">{value}</dd>
          </div>
        ))}
        {/* Tall enough for the stamp, which may hang over the edge by at most 5% of its height. */}
        <div aria-hidden="true" className="relative min-h-50 bg-cream md:col-span-3">
          <svg
            viewBox="0 0 200 200"
            className="absolute right-4 -bottom-2 size-44 -rotate-12 fill-none stroke-primary md:right-1/2 md:translate-x-1/2 lg:size-48"
          >
            <circle cx="100" cy="100" r="96" strokeWidth="3" />
            <circle cx="100" cy="100" r="66" strokeWidth="1.5" />
            <path id="stamp-ring" d="M100 176a76 76 0 1 1 .1 0" stroke="none" />
            <text className="fill-primary stroke-none text-[17px] font-bold">
              <textPath href="#stamp-ring" textLength="474">
                {companyName} · Dubai · {companyName} · Dubai ·
              </textPath>
            </text>
            <image href={mark.src} x="62" y="62" width="76" height="76" />
          </svg>
        </div>
      </dl>
    </div>
  );
}
