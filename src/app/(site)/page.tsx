import type { Metadata } from "next";
import { AboutSection } from "@/components/about-section";
import { ContactSection } from "@/components/contact-section";
import { ProductCard } from "@/components/product-card";
import { ShowMoreLink } from "@/components/show-more-link";
import { products } from "@/lib/products";
import { GlobalReach } from "./global-reach";
import { Hero } from "./hero";
import { Machinery } from "./machinery";

// Re-render at most once a day so the footer year stays current (the old app rendered it per request).
export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Shaheb Bazaar L.L.C-FZ — Global Commodity & Industrial Supply",
  description:
    "Dubai-based trading house moving LME metals, pulp, silica sand and industrial machinery between North America, Europe, MENA and Southeast Asia.",
};

export default function Index() {
  return (
    <main>
      {/* Hero */}
      <Hero />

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
            <ShowMoreLink
              href="/products"
              className="place-self-center text-sm [&>span]:text-foreground/60 hover:[&>span]:text-primary"
            />
          </div>
        </div>
      </section>

      {/* Global Reach — red band */}
      <GlobalReach />

      {/* Machinery and Spare Parts */}
      <Machinery />

      {/* Contact */}
      <ContactSection />
    </main>
  );
}
