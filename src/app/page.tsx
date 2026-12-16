import type { Metadata } from "next";
import type { ReactNode } from "react";
import logoAsset from "@/assets/sb-logo.png.asset.json";
// TODO: logo placeholder until the real sb-logo.png is added (Lovable didn't export it).
// To restore: save the file in public/ and point logoUrl at it, e.g. logoAsset.url.
const logoUrl = "/logo-placeholder.svg";
void logoAsset;
import heroImgAsset from "@/assets/hero-port.jpg";
import { ArrowUpRight, Mail, Phone, MapPin } from "lucide-react";
import { resolveHero } from "@/lib/cms/hero";
import { HeadlineSegments } from "@/lib/cms/headline-view";
import { getSectionContent } from "@/lib/repositories/cms";

const heroImg = heroImgAsset.src;

// Re-render at most once a day so the footer year stays current (the old app rendered it per request).
export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Shaheb Bazaar L.L.C-FZ — Global Commodity & Industrial Supply",
  description:
    "Dubai-based trading house moving LME metals, pulp, silica sand and industrial machinery between North America, Europe, MENA and Southeast Asia.",
};

const productCategories = [
  {
    category: "LME Metals",
    note: "LME Standards",
    items: [
      { name: "Copper Cathodes", grade: "Grade A" },
      { name: "Copper Rods", grade: "8mm — 12.5mm" },
      { name: "Aluminum Ingots", grade: "P1020A" },
    ],
  },
  {
    category: "Pulp & Paper",
    note: "Audited mills · SGS on request",
    items: [
      { name: "Hardwood Pulp", grade: "BHKP" },
      { name: "Softwood Pulp", grade: "NBSK" },
    ],
  },
  {
    category: "Industrial Minerals",
    note: "Glass & foundry grade",
    items: [{ name: "Silica Sand", grade: "Industrial / Glass" }],
  },
];

const corridors = [
  { from: "North America", to: "South Asia" },
  { from: "Europe", to: "South Asia" },
  { from: "MENA", to: "South Asia" },
];

async function loadHero() {
  try {
    return resolveHero(await getSectionContent("home", "top"));
  } catch (error) {
    console.error("Hero CMS read failed; rendering an empty hero", error);
    return resolveHero(null);
  }
}

export default async function Index() {
  const hero = await loadHero();

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Nav */}
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <a href="#top" className="flex items-center gap-3">
            <img src={logoUrl} alt="Shaheb Bazaar" className="h-9 w-9 object-contain" />
            <div className="leading-tight">
              <div className="font-display text-lg">Shaheb Bazaar</div>
              <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                L.L.C-FZ · Dubai
              </div>
            </div>
          </a>
          <nav className="hidden items-center gap-8 text-sm md:flex">
            <a href="#about" className="text-muted-foreground transition hover:text-foreground">
              About
            </a>
            <a href="#products" className="text-muted-foreground transition hover:text-foreground">
              Commodities
            </a>
            <a href="#machinery" className="text-muted-foreground transition hover:text-foreground">
              Machinery and Spare Parts
            </a>
            <a href="#contact" className="text-muted-foreground transition hover:text-foreground">
              Contact
            </a>
          </nav>

          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-sm bg-primary px-4 py-2 text-xs font-medium uppercase tracking-wider text-primary-foreground transition hover:opacity-90"
          >
            Request a Quote <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="relative isolate overflow-hidden bg-ink">
        <img
          src={heroImg}
          alt="Industrial port at dusk"
          width={1920}
          height={1280}
          className="absolute inset-0 h-full w-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/35 to-black/80" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-6 pb-28 pt-28 md:pb-40 md:pt-36">
          <div className="max-w-3xl">
            {hero.eyebrow && (
              <div className="mb-6 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-[color:var(--brand-gold)]">
                <span className="h-px w-10 bg-[color:var(--brand-gold)]" />
                {hero.eyebrow}
              </div>
            )}
            {hero.headline && (
              <h1 className="font-display text-5xl leading-[1.05] text-white text-balance md:text-7xl">
                <HeadlineSegments segments={hero.headline} />
              </h1>
            )}
            {hero.intro && (
              <p className="mt-8 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">
                {hero.intro}
              </p>
            )}
            <div className="mt-10 flex flex-wrap gap-3">
              {hero.primaryLabel && (
                <a
                  href={hero.primaryHref}
                  className="inline-flex items-center gap-2 rounded-sm bg-primary px-6 py-3 text-sm font-medium uppercase tracking-wider text-primary-foreground transition hover:opacity-90"
                >
                  {hero.primaryLabel}
                </a>
              )}
              {hero.secondaryLabel && (
                <a
                  href={hero.secondaryHref}
                  className="inline-flex items-center gap-2 rounded-sm border border-white/30 px-6 py-3 text-sm font-medium uppercase tracking-wider text-white transition hover:bg-white/10"
                >
                  {hero.secondaryLabel}
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* About — cream band */}
      <section id="about" className="bg-[color:var(--cream)] py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-12">
          <div className="md:col-span-5 md:sticky md:top-24 md:self-start">
            <div className="text-xs uppercase tracking-[0.3em] text-primary">— Who We Are</div>
            <h2 className="mt-5 font-display text-4xl leading-tight md:text-5xl">
              A specialty solutions provider.
            </h2>
            <div className="hairline mt-10" />
            <p className="mt-8 font-display text-xl italic leading-snug text-primary md:text-2xl">
              "We transform geographical distance into strategic advantage."
            </p>
          </div>
          <div className="space-y-5 text-base leading-relaxed text-foreground/80 md:col-span-6 md:col-start-7">
            <p>
              Headquartered in Dubai, we are a specialty industrial solutions provider dedicated to
              securing manufacturing supply chains. Leveraging a vetted network of producer
              relationships, we bridge the gap between specialized resources and factory floors to
              ensure continuous operational stability.
            </p>
            <p>
              Our capabilities span raw materials and commodities—including LME-grade copper rods,
              cathodes, aluminum ingots, pulp, and silica sand—alongside tailored industrial
              machinery and spare parts. By pairing precise sourcing with optimized logistics, we
              keep your production lines running uninterrupted.
            </p>
          </div>
        </div>
      </section>

      {/* Products */}
      <section id="products" className="bg-background py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <div className="text-xs uppercase tracking-[0.3em] text-primary">— Commodities</div>
              <h2 className="mt-4 max-w-2xl font-display text-4xl md:text-5xl">
                Material the world's factories are built on.
              </h2>
            </div>
            <p className="max-w-sm text-sm text-muted-foreground">
              All non-ferrous metals meet strict LME standards. Our pulp and silica are come from
              audited producers, backed by complete documentation and SGS inspection to guarantee
              exact industrial specifications.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {productCategories.map((cat) => (
              <article
                key={cat.category}
                className="group relative flex flex-col rounded-sm border border-border bg-background p-8 transition hover:border-primary/60 hover:shadow-[0_8px_30px_-12px_rgba(0,0,0,0.15)]"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.22em] text-primary">
                      {cat.note}
                    </div>
                    <h3 className="mt-3 font-display text-2xl leading-tight md:text-3xl">
                      {cat.category}
                    </h3>
                  </div>
                  <div className="h-8 w-8 shrink-0 rounded-full border border-border text-foreground/60 transition group-hover:border-primary group-hover:text-primary">
                    <ArrowUpRight className="m-auto h-full w-4" />
                  </div>
                </div>

                <div className="hairline my-7" />

                <ul className="space-y-4">
                  {cat.items.map((item) => (
                    <li key={item.name} className="flex items-baseline justify-between gap-4">
                      <span className="font-display text-lg">{item.name}</span>
                      <span className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                        {item.grade}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Global Reach — red band */}
      <section id="reach" className="relative overflow-hidden bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-12 md:items-center">
          <div className="md:col-span-5">
            <div className="text-xs uppercase tracking-[0.3em] text-white/70">
              — Supply Chain Solutions
            </div>
            <h2 className="mt-4 font-display text-3xl leading-tight md:text-4xl">
              Bridging MENA, North America, Europe and South Asia.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-white/85 md:text-base">
              We bridge the gap between global resources and local production. We leverage our
              robust producer network for cost-effective and long term supply chain solutions.
            </p>
          </div>

          <div className="md:col-span-7">
            <ul className="divide-y divide-white/15 border-y border-white/15">
              {corridors.map((c, i) => (
                <li key={c.from} className="grid grid-cols-12 items-center gap-4 py-7">
                  <div className="col-span-1 font-display text-2xl text-white/40">0{i + 1}</div>
                  <div className="col-span-4 font-display text-2xl md:text-3xl">{c.from}</div>
                  <div className="col-span-2 text-center text-[color:var(--brand-gold)]">———▶</div>
                  <div className="col-span-5 font-display text-2xl md:text-3xl">{c.to}</div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Machinery and Spare Parts */}
      <section id="machinery" className="bg-background py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="text-xs uppercase tracking-[0.3em] text-primary">
              — Machinery and Spare Parts
            </div>
            <h2 className="mt-5 font-display text-4xl leading-tight md:text-5xl">
              Specialized machinery and OEM spares, sourced on request.
            </h2>
          </div>
          <div className="md:col-span-7 space-y-6 text-lg leading-relaxed text-foreground/80">
            <p>
              Beyond commodities, we help our partners procure specialized industrial machinery and
              Original Equipment Manufacturer (OEM) spare parts — delivered with the same logistical
              discipline as the rest of our supply chain solutions.
            </p>
            <p>
              Tell us about your factory needs. We'll come back with options, lead times, and
              pricing.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-sm bg-primary px-6 py-3 text-sm font-medium uppercase tracking-wider text-primary-foreground transition hover:opacity-90"
            >
              Contact us for machinery <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-[color:var(--cream)] py-28">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 md:grid-cols-12 md:items-center">
          <div className="md:col-span-5">
            <div className="text-xs uppercase tracking-[0.3em] text-primary">— Get in Touch</div>
            <h2 className="mt-5 font-display text-4xl leading-tight md:text-5xl">
              Leverage our global network to optimize your supply chain.
            </h2>
          </div>

          <div className="md:col-span-7">
            <div className="rounded-sm border border-border bg-background p-10">
              <div className="space-y-7">
                <ContactRow
                  icon={<Mail className="h-4 w-4" />}
                  label="Email"
                  value="supply.chain@shahebbz.com"
                  href="mailto:supply.chain@shahebbz.com"
                />
                <ContactRow
                  icon={<Phone className="h-4 w-4" />}
                  label="Mobile · Dubai"
                  value="+971 50 308 2311"
                  href="tel:+971503082311"
                />
                <ContactRow
                  icon={<MapPin className="h-4 w-4" />}
                  label="Registered Office"
                  value={
                    "6th Floor, The Meydan Hotel, Grandstand Building,\nMeydan Road, Nad Al Sheba, Dubai 238784, U.A.E."
                  }
                />
              </div>
              <a
                href="mailto:supply.chain@shahebbz.com"
                className="mt-10 inline-flex items-center gap-2 rounded-sm bg-primary px-6 py-3 text-sm font-medium uppercase tracking-wider text-primary-foreground transition hover:opacity-90"
              >
                Start a conversation <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-background">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 py-10 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <img src={logoUrl} alt="" className="h-8 w-8 object-contain" />
            <div className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Shaheb Bazaar L.L.C-FZ. All rights reserved.
            </div>
          </div>
          <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Dubai · United Arab Emirates
          </div>
        </div>
      </footer>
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
    <div className="flex items-start gap-5">
      <div className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
        {icon}
      </div>
      <div>
        <div className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">{label}</div>
        <div className="mt-1 whitespace-pre-line font-display text-xl">{value}</div>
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
