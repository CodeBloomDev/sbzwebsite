import type { Metadata } from "next";
import type { ReactNode } from "react";

import "../styles.css";
import { Providers } from "./providers";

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
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font -- same Google Fonts stylesheet as the original app */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=Inter:wght@300;400;500;600&display=swap"
        />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
