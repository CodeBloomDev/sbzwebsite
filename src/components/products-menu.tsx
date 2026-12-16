"use client";

import Link from "next/link";
import { ProductCard } from "./product-card";
import { ProductsMenuCategories } from "./products-menu-categories";
import { ShowMoreLink } from "./show-more-link";
import { useEffect, useRef, useState } from "react";
import { products } from "@/lib/products";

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
            <ProductsMenuCategories active={active} onSelect={setActive} />
            <div className="grid grid-cols-2 grid-rows-[repeat(2,minmax(15rem,1fr))] gap-4 overflow-y-auto overscroll-contain">
              {products
                .filter((p) => active === "All Products" || p.category === active)
                .slice(0, 3)
                .map((p) => (
                  <ProductCard key={p.id} product={p} preview />
                ))}
              <ShowMoreLink
                href={
                  active === "All Products"
                    ? "/products"
                    : { pathname: "/products", query: { category: active } }
                }
                className="justify-center rounded-sm border hover:border-primary"
              />
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
