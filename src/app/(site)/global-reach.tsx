const corridors = [
  { from: "North America", to: "South Asia" },
  { from: "Europe", to: "South Asia" },
  { from: "MENA", to: "South Asia" },
];

export function GlobalReach() {
  return (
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
            We bridge the gap between global resources and local production. We leverage our robust
            producer network for cost-effective and long term supply chain solutions.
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
  );
}
