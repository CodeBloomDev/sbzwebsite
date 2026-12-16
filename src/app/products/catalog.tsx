"use client";
import { useState } from "react";
import { QuoteButton } from "@/components/quote";
import { products, categories } from "./data";

function ProductCard({ product: p }: { product: (typeof products)[number] }) {
  const [open, setOpen] = useState(false);
  return (
    <article
      id={p.id}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setOpen(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
      className="relative scroll-mt-24 overflow-hidden rounded-sm border bg-background"
    >
      <img src={p.image.src} alt={p.name} className="h-52 w-full bg-cream object-cover" />
      <div className="p-5">
        <span className="rounded-sm bg-cream px-2 py-1 text-xs uppercase tracking-wider text-primary">
          {p.category}
        </span>
        <h2 className="my-3 text-3xl">{p.name}</h2>
        <div className="text-sm leading-6 text-muted-foreground">
          Origin · {p.origin}
          <br />
          Certification · {p.cert}
        </div>
      </div>
      <button
        className="absolute right-3 top-3 rounded-sm bg-background px-4 py-3 text-sm shadow-sm"
        aria-expanded={open}
        onClick={(event) => {
          if (!open) event.currentTarget.closest("article")?.scrollIntoView({ block: "nearest" });
          setOpen(!open);
        }}
      >
        {open ? "Close specifications" : "Specifications"}
      </button>
      <section
        inert={!open}
        aria-label="Specifications"
        className={`absolute inset-x-0 bottom-0 flex h-[70%] ${open ? "translate-y-0" : "translate-y-full"} flex-col justify-between bg-ink p-5 text-white transition-transform duration-300 motion-reduce:transition-none`}
      >
        <h3 className="text-2xl text-brand-gold">{p.name}</h3>
        <dl>
          {Object.entries(p.specs).map(([key, value]) => (
            <div key={key} className="flex justify-between border-b border-white/20 py-2 text-sm">
              <dt>{key}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <QuoteButton product={p.name} />
      </section>
    </article>
  );
}

export default function Catalog() {
  const [filters, setFilters] = useState(false);
  const [category, setCategory] = useState("All");
  const [origin, setOrigin] = useState("All");
  const matches = products.filter(
    (p) =>
      (category === "All" || p.category === category) && (origin === "All" || p.origin === origin),
  );
  return (
    <div className="grid lg:grid-cols-[12rem_1fr] gap-8">
      <aside>
        <button
          className="flex w-full justify-between border p-3 lg:hidden"
          aria-expanded={filters}
          onClick={() => setFilters(!filters)}
        >
          Filters<span aria-hidden>{filters ? "−" : "+"}</span>
        </button>
        <div className={filters ? "pt-5 lg:pt-0" : "hidden lg:block"}>
          <fieldset className="space-y-3 text-sm">
            <legend className="mb-4 text-xs uppercase tracking-[0.2em] text-primary">
              Category
            </legend>
            {["All", ...categories].map((c) => (
              <label key={c} className="flex cursor-pointer items-center gap-3">
                <input
                  type="radio"
                  name="category"
                  className="accent-primary"
                  checked={category === c}
                  onChange={() => setCategory(c)}
                />
                {c}
              </label>
            ))}
          </fieldset>
          <label className="mt-8 block text-xs uppercase tracking-[0.2em] text-primary">
            Origin
            <select
              className="mt-3 block w-full border bg-background p-3 text-sm text-foreground"
              value={origin}
              onChange={(e) => setOrigin(e.target.value)}
            >
              {["All", ...new Set(products.map((p) => p.origin))].map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </label>
          <button
            className="mt-5 cursor-pointer text-sm underline underline-offset-4"
            onClick={() => {
              setOrigin("All");
              setCategory("All");
            }}
          >
            Reset filters
          </button>
        </div>
      </aside>
      <div className="grid content-start sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {matches.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
        {!matches.length && (
          <p role="status" className="col-span-full">
            No products match these filters.
          </p>
        )}
      </div>
    </div>
  );
}
