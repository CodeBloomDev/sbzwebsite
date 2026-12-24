import Link from "next/link";
import heroImgAsset from "@/assets/hero-port.jpg";

const heroImg = heroImgAsset.src;
const button =
  "inline-flex items-center gap-2 rounded-sm px-6 py-3 text-sm font-medium uppercase tracking-wider transition";

export function Hero() {
  return (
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
            <em className="not-italic text-[color:var(--brand-gold)]">specialized resources</em> and{" "}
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
            <Link
              href="/about"
              className={`${button} bg-brand-gold text-accent-foreground hover:opacity-90`}
            >
              About Us
            </Link>
            <a
              href="#products"
              className={`${button} bg-primary text-primary-foreground hover:opacity-90`}
            >
              Our Products
            </a>
            <a
              href="#contact"
              className={`${button} border border-white/30 text-white hover:bg-white/10`}
            >
              Talk to Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
