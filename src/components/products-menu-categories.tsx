import { categories } from "@/lib/products";

export function ProductsMenuCategories({
  active,
  onSelect,
}: {
  active: string;
  onSelect: (category: string) => void;
}) {
  const filterButton = (c: string) => (
    <button
      key={c}
      aria-pressed={c === active}
      className="product-menu-label shrink-0 cursor-pointer rounded-sm p-4 text-left aria-pressed:bg-cream aria-pressed:text-primary"
      onFocus={() => onSelect(c)}
      onMouseEnter={() => onSelect(c)}
      onClick={() => onSelect(c)}
    >
      {c}
    </button>
  );
  return (
    <div className="flex flex-col gap-2 overflow-y-auto overscroll-contain">
      {filterButton("All Products")}
      <h2
        id="product-categories"
        className="product-menu-label mx-4 mt-4 border-b border-brand-gold pb-2"
      >
        Categories
      </h2>
      <div role="group" aria-labelledby="product-categories" className="flex flex-col gap-2">
        {categories.map(filterButton)}
      </div>
    </div>
  );
}
