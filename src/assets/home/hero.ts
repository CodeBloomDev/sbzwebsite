import type { HeadlineSegment } from "@/lib/cms/headline";

// Original hero copy, kept for reference when entering CMS content. The site does not read it.
export const heroDefaults = {
  eyebrow: "Est. Dubai · United Arab Emirates",
  headline: [
    { text: "The direct link between ", style: "plain" },
    { text: "specialized resources", style: "gold" },
    { text: " and ", style: "plain" },
    { text: "industrial production", style: "red" },
    { text: ".", style: "plain" },
  ] satisfies HeadlineSegment[],
  intro:
    "Shaheb Bazaar orchestrates the flow of raw materials, commodities and industrial machinery from producers across North America, Europe and the MENA region — directly into South Asia's manufacturing hubs.",
  primaryLabel: "Our Commodities",
  primaryHref: "#products",
  secondaryLabel: "Talk to Supply Chain",
  secondaryHref: "#contact",
};
