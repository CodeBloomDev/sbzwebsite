"use client";
import Link from "next/link";
import { useState } from "react";
import type { products } from "@/lib/products";
import { ContactFormButton } from "./contact-form";

export function ProductCard({
  product: p,
  preview = false,
}: {
  product: (typeof products)[number];
  preview?: boolean;
}) {
  const href = "/products#" + p.id;
  const [open, setOpen] = useState(false);
  const specifications = { Origin: p.origin, Certification: p.cert, ...p.specs };
  return (
    <article
      id={preview ? undefined : p.id}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setOpen(true);
      }}
      onPointerLeave={(e) => {
        // Closing while the popup is open would hide the button that must get focus back.
        const popupOpen = e.currentTarget.querySelector(
          '[aria-haspopup="dialog"][data-state="open"]',
        );
        if (e.pointerType === "mouse" && !popupOpen) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && e.currentTarget.contains(e.target as Node)) setOpen(false);
      }}
      className={`relative scroll-mt-28 overflow-hidden rounded-sm border bg-background ${preview ? "flex flex-col" : ""}`}
    >
      <img
        src={p.image.src}
        alt={p.name}
        loading="lazy"
        className={`w-full bg-cream object-cover ${preview ? "min-h-0 flex-1" : "h-52"}`}
      />
      <div className={preview ? "shrink-0 px-4 py-3" : "p-5"}>
        <span className="rounded-sm bg-cream px-2 py-1 text-xs uppercase tracking-wider text-primary">
          {p.category}
        </span>
        <h2 className={preview ? "my-1 text-2xl" : "my-3 text-2xl xl:text-3xl"}>{p.name}</h2>
        <div className="text-sm leading-6 text-muted-foreground">
          Origin · {p.origin}
          <br />
          Certification · {p.cert}
        </div>
      </div>
      {preview ? (
        <Link
          href={href}
          onFocus={() => setOpen(true)}
          onBlur={() => setOpen(false)}
          className="absolute inset-0 focus-visible:outline-offset-[-3px]"
          aria-label={"View " + p.name}
        />
      ) : (
        <button
          className="absolute inset-0 cursor-pointer focus-visible:outline-offset-[-3px]"
          aria-label={(open ? "Close specifications for " : "Show specifications for ") + p.name}
          aria-expanded={open}
          onClick={(event) => {
            if (!open) event.currentTarget.closest("article")?.scrollIntoView({ block: "nearest" });
            setOpen(!open);
          }}
        />
      )}
      <section
        inert={!open}
        aria-label="Specifications"
        className={`absolute inset-x-0 bottom-0 pointer-events-none ${open ? "translate-y-0" : "translate-y-full"} bg-ink text-white flex min-h-[70%] flex-col justify-between ${preview ? "gap-1 px-3 py-2" : "gap-2 p-4 [&>button]:pointer-events-auto"} transition-transform duration-300 motion-reduce:transition-none`}
      >
        <div>
          <div className="text-xs uppercase tracking-wider text-cream">{p.category}</div>
          <h3 className="mt-1 text-xl text-brand-gold xl:text-2xl">{p.name}</h3>
        </div>
        <dl>
          {Object.entries(specifications).map(([key, value]) => (
            <div
              key={key}
              className={`flex justify-between gap-1 border-b border-white/20 text-sm ${preview ? "py-0.5" : "py-1"}`}
            >
              <dt>{key}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        {preview ? (
          <span className="rounded-sm bg-primary py-2 text-center text-sm font-medium uppercase tracking-wider text-primary-foreground">
            View product ↗
          </span>
        ) : (
          <ContactFormButton product={p.name} />
        )}
      </section>
    </article>
  );
}
