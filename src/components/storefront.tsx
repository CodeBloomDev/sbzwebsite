import Link from "next/link";
import { ProductsMenu } from "./products-menu";
import { QuoteNotifications } from "./quote";
import mark from "@/assets/logo/shaheb-bazaar_mark.svg";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-3">
          <img src={mark.src} alt="Shaheb Bazaar" className="h-9 w-9 object-contain" />
          <div className="hidden leading-tight sm:block">
            <div className="font-display text-lg">Shaheb Bazaar</div>
            <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              L.L.C-FZ · Dubai
            </div>
          </div>
        </Link>
        <nav className="flex items-center gap-4 text-sm sm:gap-8">
          <Link href="/#about" className="text-muted-foreground transition hover:text-foreground">
            About
          </Link>
          <ProductsMenu />
          <Link href="/#contact" className="text-muted-foreground transition hover:text-foreground">
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <QuoteNotifications />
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
