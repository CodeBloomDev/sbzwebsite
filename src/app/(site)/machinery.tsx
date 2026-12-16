import { ArrowUpRight } from "lucide-react";

export function Machinery() {
  return (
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
            Tell us about your factory needs. We'll come back with options, lead times, and pricing.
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
  );
}
