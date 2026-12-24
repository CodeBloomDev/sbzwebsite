import Link from "next/link";
import logo from "@/assets/logo/shaheb-bazaar_full.svg";
import {
  companyName,
  officeAddress,
  officeEmail,
  officePhone,
  officePhoneHref,
} from "@/lib/company";
import { categories } from "@/lib/products";
import { ContactFormNotifications } from "./contact-form";

const columns = [
  {
    title: "Company",
    links: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Products",
    links: [
      { label: "All Products", href: "/products" },
      ...categories.map((category) => ({
        label: category,
        href: { pathname: "/products", query: { category } },
      })),
      { label: "Machinery and Spare Parts", href: "/#machinery" },
    ],
  },
];

const link = "underline-offset-4 transition hover:text-white hover:underline";

export function Footer() {
  return (
    <footer className="bg-primary text-sm text-white/90">
      <ContactFormNotifications />
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 py-16 md:grid-cols-3 lg:grid-cols-12">
          <div className="col-span-2 md:col-span-3 lg:col-span-4">
            <Link href="/" className="inline-block">
              {/* All white: the logo's own red and gold are hard to see on brand red. */}
              <img src={logo.src} alt="Shaheb Bazaar" className="h-12 w-auto brightness-0 invert" />
            </Link>
            <p className="mt-6 max-w-xs leading-relaxed">
              Dubai trading house supplying raw materials, machinery and spare parts.
            </p>
          </div>
          {columns.map(({ title, links }) => (
            <nav
              key={title}
              aria-label={title}
              className="lg:col-span-2 lg:last-of-type:col-span-3"
            >
              <h2 className="text-base text-white">{title}</h2>
              <ul className="mt-5 space-y-3">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <Link href={href} className={link}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div className="col-span-2 md:col-span-1 lg:col-span-3">
            <h2 className="text-base text-white">Get in Touch</h2>
            <address className="mt-5 space-y-3 not-italic">
              <a href={`mailto:${officeEmail}`} className={`block ${link}`}>
                {officeEmail}
              </a>
              <a href={officePhoneHref} className={`block ${link}`}>
                {officePhone}
              </a>
              <p className="leading-relaxed text-balance">{officeAddress}, U.A.E.</p>
            </address>
          </div>
        </div>
        <div className="flex flex-col justify-between gap-3 border-t border-white/25 py-6 text-xs md:flex-row">
          <p>
            © {new Date().getFullYear()} {companyName}. All rights reserved.
          </p>
          <p>Dubai · United Arab Emirates</p>
        </div>
      </div>
    </footer>
  );
}
