import { NetworkMap } from "@/components/network-map/network-map";
import { companyName } from "@/lib/company";

/** The map fills the right 70% and the title stands in the gap on the left. */
export function AboutHero() {
  return (
    <section id="top" className="grid bg-cream">
      {/* Phones are too narrow for two columns, so there the title follows the map. */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col px-6 max-md:order-last max-md:-mt-[8%] md:col-start-1 md:row-start-1">
        <div className="my-auto md:max-w-52 lg:max-w-72 xl:max-w-84">
          <h1 className="font-display text-4xl text-balance sm:text-5xl md:text-3xl lg:text-4xl xl:text-5xl">
            About <em className="md:block">{companyName}</em>
          </h1>
          <p className="mt-3 font-display text-2xl italic text-primary md:text-lg lg:text-xl xl:text-2xl">
            “We transform geographical distance into strategic advantage.”
          </p>
        </div>
        <div className="hairline max-md:mt-9" />
      </div>
      {/* The limit keeps the gap wide enough for the title on very wide screens. Tablets crop the
          map, so its left edge fades out there. */}
      <div className="min-w-0 pt-3 md:col-start-1 md:row-start-1 md:ml-auto md:py-5 lg:py-7 md:w-[70%] md:max-w-[84rem] md:max-lg:mask-l-from-93%">
        <NetworkMap drawOnLoad />
      </div>
    </section>
  );
}
