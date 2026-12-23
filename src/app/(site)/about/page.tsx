import { AboutSection, aboutQuote } from "@/components/about-section";
import { companyName } from "@/lib/company";
import { CompanyRecord } from "./company-record";
import { Network } from "./network";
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
      <div className="mx-auto max-w-7xl px-6 py-14">
        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl">
          About <em>{companyName}</em>
        </h1>
        <p className="mt-3 font-display text-2xl italic text-primary md:text-3xl">“{aboutQuote}”</p>
        <div className="hairline mt-9" />
      </div>
      <AboutSection standalone />
      <Network />
      <section aria-labelledby="company-title" className="mx-auto max-w-7xl px-6 pt-24 pb-32">
        <h2 id="company-title" className="mb-6 font-display text-4xl md:text-6xl">
          Company at a Glance
        </h2>
        <Supply />
        <CompanyRecord />
      </section>
    </main>
  );
}
