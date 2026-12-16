import type { Metadata } from "next";
import Link from "next/link";
import { AboutSection } from "@/components/about-section";
import { ContactSection } from "@/components/contact-section";
import { ProductCard } from "@/components/product-card";
import { Header, Footer } from "@/components/storefront";
import heroImgAsset from "@/assets/hero-port.jpg";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { products } from "./products/data";

const heroImg = heroImgAsset.src;

// Re-render at most once a day so the footer year stays current (the old app rendered it per request).
export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Shaheb Bazaar L.L.C-FZ — Global Commodity & Industrial Supply",
  description:
    "Dubai-based trading house moving LME metals, pulp, silica sand and industrial machinery between North America, Europe, MENA and Southeast Asia.",
};

const corridors = [
  { from: "North America", to: "South Asia" },
  { from: "Europe", to: "South Asia" },
  { from: "MENA", to: "South Asia" },
];

export default function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Nav */}
      <Header />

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
            <div className="mb-6 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-[color:var(--brand-gold)]">
              <span className="h-px w-10 bg-[color:var(--brand-gold)]" />
              Est. Dubai · United Arab Emirates
            </div>
            <h1 className="font-display text-5xl leading-[1.05] text-white text-balance md:text-7xl">
              The direct link between{" "}
              <em className="not-italic text-[color:var(--brand-gold)]">specialized resources</em>{" "}
              and{" "}
              <span className="text-[color:var(--brand-red)] underline decoration-[color:var(--brand-red)]/40 decoration-2 underline-offset-[10px]">
                industrial production
              </span>
              .
            </h1>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">
              Shaheb Bazaar orchestrates the flow of raw materials, commodities and industrial
              machinery from producers across North America, Europe and the MENA region — directly
              into South Asia's manufacturing hubs.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="#products"
                className="inline-flex items-center gap-2 rounded-sm bg-primary px-6 py-3 text-sm font-medium uppercase tracking-wider text-primary-foreground transition hover:opacity-90"
              >
                Our Products
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-sm border border-white/30 px-6 py-3 text-sm font-medium uppercase tracking-wider text-white transition hover:bg-white/10"
              >
                Talk to Supply Chain
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About — cream band */}
      <AboutSection />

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

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-[repeat(3,minmax(0,1fr))_auto]">
            {products.slice(0, 3).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
            <Link
              href="/products"
              className="group flex flex-col items-center gap-3 place-self-center text-sm text-muted-foreground transition hover:text-primary"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-border text-foreground/60 transition group-hover:border-primary group-hover:text-primary">
                <ArrowRight className="h-5 w-5" />
              </span>
              Show more
            </Link>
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
      <ContactSection />

      {/* Footer */}
      <Footer />
    </div>
  );
}
