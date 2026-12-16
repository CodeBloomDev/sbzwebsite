import { Building2, Cog, Languages, Layers, MapPin, Store } from "lucide-react";
import { officeAddress } from "@/components/contact-section";
import { Network } from "./network";
import { AboutSection, aboutQuote } from "@/components/about-section";
import { Header, Footer } from "@/components/storefront";

export const metadata = {
  title: "About — Shaheb Bazaar",
  description:
    "Shaheb Bazaar L.L.C-FZ is a Dubai trading house supplying raw materials, machinery and spare parts.",
};
export const revalidate = 86400;

const company = "Shaheb Bazaar L.L.C-FZ";
const activities = [
  {
    icon: Cog,
    title: "Industrial Machinery & Equipment",
    text: "We supply machinery, industrial equipment and spare parts to businesses across international markets.",
  },
  {
    icon: Layers,
    title: "Raw Materials",
    text: "We wholesale and supply raw materials to manufacturers and industrial customers worldwide.",
  },
];
const details = [
  { icon: Building2, label: "Company", value: company },
  { icon: Store, label: "Business type", value: "Trading Firm" },
  { icon: Languages, label: "Business language", value: "English" },
  { icon: MapPin, label: "Registered office", value: `${officeAddress}, United Arab Emirates` },
];

export default function About() {
  return (
    <>
      <Header />
      <main>
        <div className="mx-auto max-w-7xl px-6 py-14">
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl">
            About <em>{company}</em>
          </h1>
          <p className="mt-3 font-display text-2xl italic text-primary md:text-3xl">
            “{aboutQuote}”
          </p>
          <div className="hairline mt-9" />
        </div>
        <AboutSection standalone />
        <Network />
        <section aria-labelledby="company-title" className="mx-auto max-w-7xl px-6 py-20">
          <h2 id="company-title" className="font-display text-4xl md:text-5xl">
            Company at a Glance
          </h2>
          <div className="hairline my-9" />
          <div className="grid gap-12">
            <div>
              <h3 className="mb-7 text-3xl">What we supply</h3>
              <div className="grid gap-8 md:grid-cols-2 lg:gap-16">
                {activities.map(({ icon: Icon, title, text }) => (
                  <div key={title} className="flex gap-4">
                    <Icon
                      aria-hidden="true"
                      className="mt-1 size-7 shrink-0 text-brand-gold"
                      strokeWidth={1.5}
                    />
                    <div>
                      <h4 className="text-2xl">{title}</h4>
                      <p className="mt-2 leading-relaxed text-foreground/80">{text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div className="hairline mb-9" />
              <h3 className="mb-7 text-3xl">Company information</h3>
              <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-[1fr_0.8fr_1fr_2fr]">
                {details.map(({ icon: Icon, label, value }) => (
                  <div key={label}>
                    <dt className="flex items-center gap-2 text-xs uppercase tracking-wider text-muted-foreground">
                      <Icon aria-hidden="true" className="size-4 text-brand-gold" />
                      {label}
                    </dt>
                    <dd className="mt-1 whitespace-pre-line pl-6 font-display text-xl">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
