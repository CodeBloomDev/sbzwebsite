"use client";

import { startTransition, Suspense, useOptimistic, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ChevronDown, RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectValue,
  SelectItem,
} from "@/components/ui/select";
import { ProductCard } from "@/components/product-card";
import { products, categories } from "./data";

const origins = [...new Set(products.map((p) => p.origin))].sort();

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
  const [filters, setFilters] = useState(false);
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
      <aside className="rounded-sm border bg-background p-4 shadow-sm lg:sticky lg:top-24 lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto">
        <div className="flex items-center justify-between">
          <div className="hidden items-center gap-2 text-sm font-medium lg:flex">
            <SlidersHorizontal size={16} className="text-primary" />
            Filters
          </div>
          <button
            className="flex items-center gap-2 py-1 text-sm font-medium lg:hidden"
            aria-expanded={filters}
            onClick={() => setFilters(!filters)}
          >
            <SlidersHorizontal size={16} className="text-primary" />
            Filters
            <ChevronDown size={16} className={filters ? "rotate-180" : ""} />
          </button>
          <span aria-live="polite" className="text-xs text-muted-foreground">
            {matches.length} {matches.length === 1 ? "product" : "products"}
          </span>
        </div>
        <div className={filters ? "" : "hidden lg:block"}>
          <label className="mt-5 flex items-center gap-2 rounded-sm border px-3 focus-within:border-primary">
            <Search size={16} className="shrink-0 text-muted-foreground" />
            <input
              type="search"
              aria-label="Search products"
              placeholder="Search products"
              className="min-w-0 flex-1 py-3 text-base outline-none lg:text-sm"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <fieldset className="mt-6 space-y-1">
            <legend className="mb-2 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              Category
            </legend>
            {["All", ...categories].map((c) => (
              <label
                key={c}
                className="relative flex cursor-pointer items-center justify-between rounded-sm border-l-2 border-transparent px-3 py-3 text-sm transition-colors hover:bg-muted has-checked:border-primary has-checked:bg-cream has-checked:text-primary has-focus-visible:outline"
              >
                <input
                  type="radio"
                  className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                  name="category"
                  aria-label={c}
                  checked={category === c}
                  onChange={() => setCategory(c)}
                />
                {c === "All" ? "All Products" : c}
                <span aria-hidden className="text-xs tabular-nums">
                  {c === "All"
                    ? candidates.length
                    : candidates.filter((p) => p.category === c).length}
                </span>
              </label>
            ))}
          </fieldset>
          <label
            htmlFor="origin"
            className="mt-6 block text-[11px] uppercase tracking-[0.2em] text-muted-foreground"
          >
            Origin
          </label>
          <Select value={origin} onValueChange={setOrigin}>
            <SelectTrigger
              id="origin"
              className="mt-2 h-11 rounded-sm bg-background text-base shadow-none transition-colors hover:border-primary/50 data-[state=open]:border-primary lg:text-sm [&>svg]:transition-transform data-[state=open]:[&>svg]:rotate-180"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent collisionPadding={12} className="rounded-sm shadow-lg">
              {["All", ...origins].map((country) => (
                <SelectItem
                  key={country}
                  value={country}
                  className="min-h-11 cursor-pointer px-3 pr-9 transition-colors focus:bg-muted focus:text-foreground data-[state=checked]:bg-cream data-[state=checked]:font-medium data-[state=checked]:text-primary lg:min-h-9"
                >
                  {country === "All" ? "All origins" : country}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <button
          disabled={!active}
          className={`mt-5 w-full cursor-pointer items-center justify-center gap-2 border-t pt-4 text-sm text-primary disabled:cursor-default disabled:text-muted-foreground ${filters || active ? "flex" : "hidden lg:flex"}`}
          onClick={reset}
        >
          <RotateCcw size={14} />
          Reset filters
        </button>
      </aside>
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
