import { ContactSection } from "@/components/contact-section";
import { Header, Footer } from "@/components/storefront";

export const metadata = {
  title: "Contact — Shaheb Bazaar",
  description: "Email, phone and registered office of Shaheb Bazaar L.L.C-FZ in Dubai.",
};
export const revalidate = 86400;

export default function Contact() {
  return (
    <>
      <Header />
      <main>
        <h1 className="mx-auto max-w-7xl px-6 py-14 font-display text-5xl md:text-6xl">Contact</h1>
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
