import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import type { ReactNode } from "react";

import "../styles.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-cormorant",
});
const sans = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Shaheb Bazaar L.L.C-FZ — Global Commodity & Industrial Supply",
  description:
    "Shaheb Bazaar orchestrates raw materials, LME-grade metals, pulp and industrial machinery from North America, Europe and MENA to Southeast Asia's manufacturing hubs.",
  openGraph: {
    title: "Shaheb Bazaar L.L.C-FZ",
    description: "Global commodity & industrial supply, Dubai.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
