import { useState } from "react";
import { ChevronDown, RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import { categories, type products } from "@/lib/products";
import { OriginSelect } from "./origin-select";

export function CatalogFilters({
  candidates,
  count,
  active,
  category,
  setCategory,
  origin,
  setOrigin,
  query,
  setQuery,
  reset,
}: {
  candidates: typeof products;
  count: number;
  active: boolean;
  category: string;
  setCategory: (category: string) => void;
  origin: string;
  setOrigin: (origin: string) => void;
  query: string;
  setQuery: (query: string) => void;
  reset: () => void;
}) {
  const [filters, setFilters] = useState(false);
  return (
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
          {count} {count === 1 ? "product" : "products"}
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
        <OriginSelect origin={origin} setOrigin={setOrigin} />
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
  );
}
