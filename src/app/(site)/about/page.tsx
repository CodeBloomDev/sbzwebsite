import { ContactCta } from "@/components/contact-cta";
import { AboutHero } from "./about-hero";
import { AboutSection } from "./about-section";
import { CompanyRecord } from "./company-record";
import { Supply } from "./supply";

export const metadata = {
  title: "About — Shaheb Bazaar",
  description:
    "Shaheb Bazaar L.L.C-FZ is a Dubai trading house supplying raw materials, machinery and spare parts.",
};
export const revalidate = 86400;

export default function About() {
  return (
    <main>
      <AboutHero />
      <AboutSection />
      <section aria-labelledby="company-title" className="mx-auto max-w-7xl px-6 pt-24 pb-32">
        <h2 id="company-title" className="mb-6 font-display text-4xl md:text-6xl">
          Company at a Glance
        </h2>
        <Supply />
        <CompanyRecord />
      </section>
      <ContactCta withProducts />
    </main>
  );
}
