"use client";

import { useState } from "react";
import { categories, products } from "@/app/products/data";

export function ProductsMenu() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(categories[0]);
  return (
    <div
      className="flex h-16 items-center"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <a
        href="/products"
        className="text-muted-foreground transition hover:text-foreground"
        onFocus={() => setOpen(true)}
      >
        Products
      </a>
      {open && (
        <section
          aria-label="Product categories"
          className="absolute inset-x-0 top-full hidden h-[70vh] overflow-auto border-y bg-background shadow-lg lg:block"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-[16rem_1fr] gap-12 px-6 py-12">
            <div className="flex flex-col gap-2">
              {categories.map((c) => (
                <button
                  key={c}
                  aria-pressed={c === active}
                  className="cursor-pointer rounded-sm p-4 text-left font-display text-2xl aria-pressed:bg-cream aria-pressed:text-primary"
                  onFocus={() => setActive(c)}
                  onMouseEnter={() => setActive(c)}
                  onClick={() => setActive(c)}
                >
                  {c}
                </button>
              ))}
              <a
                href="/products"
                className="mt-5 px-4 text-xs uppercase tracking-wider text-primary underline underline-offset-4"
              >
                See All Products
              </a>
            </div>
            <div className="grid grid-cols-2 gap-6">
              {products
                .filter((p) => p.category === active)
                .map((p) => (
                  <a
                    key={p.id}
                    href={"/products?product=" + p.id + "#" + p.id}
                    onClick={() => setOpen(false)}
                    className="self-start font-display text-3xl hover:text-primary"
                  >
                    <img
                      src={p.image.src}
                      alt=""
                      className="mb-4 h-[38vh] w-full rounded-sm bg-cream object-cover"
                    />
                    {p.name}
                  </a>
                ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
