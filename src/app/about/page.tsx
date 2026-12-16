import { AboutSection } from "@/components/about-section";
import { Header, Footer } from "@/components/storefront";

export const metadata = {
  title: "About — Shaheb Bazaar",
  description:
    "Shaheb Bazaar L.L.C-FZ is a Dubai trading house supplying raw materials, machinery and spare parts.",
};
export const revalidate = 86400;

// Facts from docs/Company_profile_SB.pdf.
const facts = [
  {
    title: "Raw materials",
    text: "Wholesale and supply of raw materials to customers of other countries.",
  },
  {
    title: "Machinery and spare parts",
    text: "Wholesale and supply of machines, equipment and spare parts to customers of other countries.",
  },
  {
    title: "Focus markets",
    text: "Far East, Indian Subcontinent, Middle East, Central Asia and Africa.",
  },
];

export default function About() {
  return (
    <>
      <Header />
      <main>
        <h1 className="mx-auto max-w-7xl px-6 py-14 font-display text-5xl md:text-6xl">About</h1>
        <AboutSection />
        <section
          aria-label="Company profile"
          className="mx-auto grid max-w-7xl gap-12 px-6 py-28 md:grid-cols-3"
        >
          {facts.map((fact) => (
            <div key={fact.title}>
              <h2 className="font-display text-2xl md:text-3xl">{fact.title}</h2>
              <div className="hairline my-6" />
              <p className="text-base leading-relaxed text-foreground/80">{fact.text}</p>
            </div>
          ))}
        </section>
      </main>
      <Footer />
    </>
  );
}
