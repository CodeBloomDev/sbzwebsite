export function AboutSection() {
  return (
    <section id="about" className="bg-background py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-12">
        <div className="md:col-span-5 md:sticky md:top-24 md:self-start">
          <div className="text-xs uppercase tracking-[0.3em] text-primary">— Who We Are</div>
          <h2 className="mt-5 font-display text-4xl leading-tight md:text-5xl">
            A specialty solutions provider.
          </h2>
        </div>
        <div className="space-y-5 text-base leading-relaxed text-foreground/80 md:col-span-6 md:col-start-7 [&>p:first-child]:mb-8 [&>p:first-child]:text-xl [&>p:first-child]:text-foreground md:[&>p:first-child]:text-2xl">
          <p>
            Headquartered in Dubai, we are a specialty industrial solutions provider dedicated to
            securing manufacturing supply chains. Leveraging a vetted network of producer
            relationships, we bridge the gap between specialized resources and factory floors to
            ensure continuous operational stability.
          </p>
          <p>
            Our capabilities span raw materials and commodities—including LME-grade copper rods,
            cathodes, aluminum ingots, pulp, and silica sand—alongside tailored industrial machinery
            and spare parts. By pairing precise sourcing with optimized logistics, we keep your
            production lines running uninterrupted.
          </p>
        </div>
      </div>
    </section>
  );
}
