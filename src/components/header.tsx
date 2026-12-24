import Link from "next/link";
import { ProductsMenu } from "./products-menu";
import { ContactLink } from "./contact-link";
import { NavLink } from "./nav-link";
import mark from "@/assets/logo/shaheb-bazaar_mark.svg";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur">
      <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto] grid-rows-[4rem_auto] items-center px-6 md:grid-cols-[1fr_auto_1fr] md:grid-rows-1">
        <Link href="/" className="flex items-center justify-self-start gap-3">
          <img src={mark.src} alt="Shaheb Bazaar" className="h-9 w-9 object-contain" />
          <div className="hidden leading-tight sm:block">
            <div className="font-display text-lg">Shaheb Bazaar</div>
            <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              L.L.C-FZ · Dubai
            </div>
          </div>
        </Link>
        <nav className="col-span-2 row-start-2 flex items-center justify-self-center gap-8 text-sm md:col-span-1 md:row-start-1 md:col-start-2">
          <NavLink href="/">Home</NavLink>
          <NavLink href="/about">About</NavLink>
          <ProductsMenu />
        </nav>
        <div className="justify-self-end">
          <ContactLink />
        </div>
      </div>
    </header>
  );
}
