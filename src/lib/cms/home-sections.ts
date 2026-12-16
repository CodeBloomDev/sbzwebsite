export type HomeSection = {
  key: "top" | "about" | "products" | "reach" | "machinery" | "contact";
  label: string;
  description: string;
  fields: string[];
};

export const HOME_SECTIONS: readonly HomeSection[] = [
  {
    key: "top",
    label: "Hero",
    description:
      "The opening banner with the headline, intro paragraph and call-to-action buttons.",
    fields: [
      "Eyebrow",
      "Headline",
      "Intro paragraph",
      "Primary button",
      "Secondary button",
      "Background image",
    ],
  },
  {
    key: "about",
    label: "About",
    description: "The “Who We Are” band introducing the company.",
    fields: ["Eyebrow", "Heading", "Quote", "Body paragraphs"],
  },
  {
    key: "products",
    label: "Commodities",
    description: "The commodity categories and their product grades.",
    fields: ["Eyebrow", "Heading", "Summary", "Product categories"],
  },
  {
    key: "reach",
    label: "Supply Chain",
    description: "The red band listing the trade corridors.",
    fields: ["Eyebrow", "Heading", "Body", "Corridors"],
  },
  {
    key: "machinery",
    label: "Machinery",
    description: "Machinery and OEM spare parts sourcing.",
    fields: ["Eyebrow", "Heading", "Body paragraphs", "Button label"],
  },
  {
    key: "contact",
    label: "Contact",
    description: "The “Get in Touch” section with contact details.",
    fields: ["Eyebrow", "Heading", "Body", "Contact details"],
  },
];

export function isHomeSectionKey(value: unknown): value is HomeSection["key"] {
  return HOME_SECTIONS.some((section) => section.key === value);
}
