import { Header, Footer } from "@/components/storefront";
import Catalog from "./catalog";

export const metadata = { title: "Products — Shaheb Bazaar" };
export const revalidate = 86400;

export default function Products() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-7xl px-6 py-14">
        <h1 className="font-display text-5xl md:text-6xl">Products</h1>
        <div className="hairline my-9" />
        <Catalog />
      </main>
      <Footer />
    </>
  );
}
