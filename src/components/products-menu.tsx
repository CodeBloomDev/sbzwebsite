"use client";

import Link from "next/link";
import { ProductCard } from "./product-card";
import { useState } from "react";
import { categories, products } from "@/app/products/data";

export function ProductsMenu() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("All Products");
  return (
    <div
      className="flex h-11 items-center md:h-16"
      onMouseEnter={() => {
        setActive("All Products");
        setOpen(true);
      }}
      onMouseLeave={() => setOpen(false)}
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
          aria-label="Product categories"
          className="absolute inset-x-0 top-full hidden h-[70vh] border-y bg-background shadow-lg lg:block"
        >
          <div className="mx-auto grid h-full max-w-7xl grid-cols-[minmax(12rem,20%)_1fr] gap-6 px-6 py-6 grid-rows-1">
            <div
              role="group"
              aria-label="Categories"
              className="flex flex-col gap-2 overflow-y-auto overscroll-contain"
            >
              {["All Products", ...categories].map((c) => (
                <button
                  key={c}
                  aria-pressed={c === active}
                  className="shrink-0 cursor-pointer rounded-sm p-4 text-left font-display text-2xl aria-pressed:bg-cream aria-pressed:text-primary"
                  onFocus={() => setActive(c)}
                  onMouseEnter={() => setActive(c)}
                  onClick={() => setActive(c)}
                >
                  {c}
                </button>
              ))}
              <Link
                href="/products"
                className="mt-5 px-4 text-xs uppercase tracking-wider text-primary underline underline-offset-4"
              >
                See All Products
              </Link>
            </div>
            <div className="grid grid-cols-3 content-start gap-4 overflow-y-auto overscroll-contain">
              {products
                .filter((p) => active === "All Products" || p.category === active)
                .slice(0, 3)
                .map((p) => (
                  <ProductCard key={p.id} product={p} preview />
                ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
