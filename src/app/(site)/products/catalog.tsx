"use client";

import { startTransition, Suspense, useOptimistic, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ProductCard } from "@/components/product-card";
import { products, categories } from "@/lib/products";
import { CatalogFilters } from "./catalog-filters";

export default function Catalog() {
  return (
    <Suspense fallback={<CatalogView category="All" />}>
      <FilteredCatalog />
    </Suspense>
  );
}

function FilteredCatalog() {
  const selected = useSearchParams().get("category");
  return <CatalogView category={categories.find((c) => c === selected) ?? "All"} />;
}

function CatalogView({ category: selected }: { category: string }) {
  const [category, selectCategory] = useOptimistic(selected);
  function setCategory(next: string) {
    const url = new URL(window.location.href);
    if (next === "All") url.searchParams.delete("category");
    else url.searchParams.set("category", next);
    startTransition(() => {
      selectCategory(next);
      window.history.replaceState(null, "", url);
    });
  }
  const [origin, setOrigin] = useState("All");
  const [query, setQuery] = useState("");
  const candidates = products.filter(
    (p) =>
      (origin === "All" || p.origin === origin) &&
      p.name.toLowerCase().includes(query.trim().toLowerCase()),
  );
  const matches = candidates.filter((p) => category === "All" || p.category === category);
  const active = category !== "All" || origin !== "All" || !!query;
  function reset() {
    setQuery("");
    setCategory("All");
    setOrigin("All");
  }
  return (
    <div className="grid items-start gap-7 lg:grid-cols-[15rem_1fr]">
      <CatalogFilters
        candidates={candidates}
        count={matches.length}
        active={active}
        category={category}
        setCategory={setCategory}
        origin={origin}
        setOrigin={setOrigin}
        query={query}
        setQuery={setQuery}
        reset={reset}
      />
      <div className="grid min-w-0 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {matches.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
        {!matches.length && (
          <p role="status" className="col-span-full rounded-sm bg-cream p-8 text-center">
            No products match these filters.
          </p>
        )}
      </div>
    </div>
  );
}
