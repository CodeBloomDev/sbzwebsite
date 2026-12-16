import type { ReactNode } from "react";
import { Header, Footer } from "@/components/storefront";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}
