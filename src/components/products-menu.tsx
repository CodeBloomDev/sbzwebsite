"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ProductCard } from "./product-card";
import { useEffect, useRef, useState } from "react";
import { categories, products } from "@/app/products/data";

export function ProductsMenu() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("All Products");
  const panel = useRef<HTMLElement>(null);

  useEffect(() => {
    const menu = panel.current;
    const header = menu?.closest("header");
    if (!menu || !header) return;

    const handleExit = (event: MouseEvent) => {
      const bounds = menu.getBoundingClientRect();
      if (
        event.clientY >= bounds.bottom ||
        event.clientX < bounds.left ||
        event.clientX >= bounds.right
      ) {
        setOpen(false);
      }
    };

    header.addEventListener("mouseleave", handleExit);
    return () => header.removeEventListener("mouseleave", handleExit);
  }, [open]);

  const filterButton = (c: string) => (
    <button
      key={c}
      aria-pressed={c === active}
      className="product-menu-label shrink-0 cursor-pointer rounded-sm p-4 text-left aria-pressed:bg-cream aria-pressed:text-primary"
      onFocus={() => setActive(c)}
      onMouseEnter={() => setActive(c)}
      onClick={() => setActive(c)}
    >
      {c}
    </button>
  );
  return (
    <div
      className="flex h-11 items-center md:h-16"
      onMouseEnter={() => {
        if (open) return;
        setActive("All Products");
        setOpen(true);
      }}
      onClick={(e) => {
        if ((e.target as Element).closest("a")) setOpen(false);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <Link
        href="/products"
        className="text-muted-foreground transition hover:text-foreground"
        onFocus={() => setOpen(true)}
      >
        Products
      </Link>
      {open && (
        <section
          ref={panel}
          aria-label="Product categories"
          className="absolute inset-x-0 top-full hidden h-[clamp(35rem,70vh,52rem)] max-h-[calc(100dvh-5rem)] border-y bg-background shadow-lg lg:block"
        >
          <div className="mx-auto grid h-full max-w-7xl grid-cols-[minmax(12rem,20%)_1fr] gap-6 px-6 py-4 grid-rows-1">
            <div className="flex flex-col gap-2 overflow-y-auto overscroll-contain">
              {filterButton("All Products")}
              <h2
                id="product-categories"
                className="product-menu-label mx-4 mt-4 border-b border-brand-gold pb-2"
              >
                Categories
              </h2>
              <div
                role="group"
                aria-labelledby="product-categories"
                className="flex flex-col gap-2"
              >
                {categories.map(filterButton)}
              </div>
            </div>
            <div className="grid grid-cols-2 grid-rows-[repeat(2,minmax(15rem,1fr))] gap-4 overflow-y-auto overscroll-contain">
              {products
                .filter((p) => active === "All Products" || p.category === active)
                .slice(0, 3)
                .map((p) => (
                  <ProductCard key={p.id} product={p} preview />
                ))}
              <Link
                href={
                  active === "All Products"
                    ? "/products"
                    : { pathname: "/products", query: { category: active } }
                }
                className="group flex flex-col items-center justify-center gap-3 rounded-sm border text-muted-foreground transition hover:border-primary hover:text-primary"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full border group-hover:border-primary">
                  <ArrowRight className="h-5 w-5" />
                </span>
                Show more
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
