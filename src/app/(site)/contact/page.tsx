import { OfficeDetails } from "@/components/contact-section";
import { officeEmail } from "@/lib/company";
import { ContactForm } from "@/components/contact-form";

export const metadata = {
  title: "Contact — Shaheb Bazaar",
  description: "Email, phone and registered office of Shaheb Bazaar L.L.C-FZ in Dubai.",
};
export const revalidate = 86400;

export default function Contact() {
  return (
    <main id="contact" className="mx-auto max-w-7xl px-6 py-14">
      <h1 className="font-display text-5xl md:text-6xl">Contact</h1>
      <p className="mt-3 font-display text-2xl italic text-primary md:text-3xl">
        Let&apos;s connect the world together
      </p>
      <div className="hairline my-9" />
      <div className="grid gap-10 md:grid-cols-2 lg:gap-24">
        <section>
          <h2 className="mb-6 font-display text-3xl md:text-4xl">Let us know what you need</h2>
          <ContactForm recipient={officeEmail} />
        </section>
        <section>
          <h2 className="mb-6 font-display text-3xl md:text-4xl">Our office</h2>
          <OfficeDetails addressFirst />
        </section>
      </div>
    </main>
  );
}
