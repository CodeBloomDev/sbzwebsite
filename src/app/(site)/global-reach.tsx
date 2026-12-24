import { NetworkMap } from "@/components/network-map/network-map";

export function GlobalReach() {
  return (
    <section id="reach" className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 xl:grid-cols-12 xl:items-center">
        <div className="xl:col-span-5">
          <div className="text-xs uppercase tracking-[0.3em] text-white/70">
            — Supply Chain Solutions
          </div>
          <h2 className="mt-4 font-display text-3xl leading-tight md:text-4xl">
            Bridging MENA, North America, Europe and South Asia.
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-white/85 md:text-base">
            We bridge the gap between global resources and local production. We leverage our robust
            producer network for cost-effective and long term supply chain solutions.
          </p>
        </div>

        <div className="max-xl:-mx-6 xl:col-span-7">
          <NetworkMap tone="red" />
        </div>
      </div>
    </section>
  );
}
