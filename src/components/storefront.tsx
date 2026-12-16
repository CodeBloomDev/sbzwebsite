import Link from "next/link";
import { ProductsMenu } from "./products-menu";
import { ContactFormButton, ContactFormNotifications } from "./contact-form";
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
          <Link href="/about" className="text-muted-foreground transition hover:text-foreground">
            About
          </Link>
          <ProductsMenu />
          <Link href="/contact" className="text-muted-foreground transition hover:text-foreground">
            Contact
          </Link>
        </nav>
        <div className="justify-self-end">
          <ContactFormButton />
        </div>
      </div>
    </header>
  );
}
export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <ContactFormNotifications />
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 py-10 md:flex-row md:items-center">
        <div className="flex items-center gap-3">
          <Link href="/">
            <img src={mark.src} alt="Shaheb Bazaar" className="h-8 w-8 object-contain" />
          </Link>
          <div className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Shaheb Bazaar L.L.C-FZ. All rights reserved.
          </div>
        </div>
        <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
          Dubai · United Arab Emirates
        </div>
      </div>
    </footer>
  );
}
