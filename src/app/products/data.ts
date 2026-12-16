import copper from "@/assets/copper.jpg";
import aluminum from "@/assets/aluminum.jpg";
import pulp from "@/assets/pulp.jpg";
// Placeholder images from https://silkcitybd.com/products
import soda from "@/assets/soda.png";
import dolomite from "@/assets/dolomite.png";

export const products = [
  {
    id: "copper",
    name: "Copper Cathodes",
    category: "LME Metals",
    origin: "Chile",
    cert: "ISO 9001",
    image: copper,
    specs: { Grade: "A", Copper: "99.99% min", Packing: "2 t bundles" },
  },
  {
    id: "aluminum",
    name: "Aluminum Ingots",
    category: "LME Metals",
    origin: "UAE",
    cert: "ISO 14001",
    image: aluminum,
    specs: { Grade: "P1020A", Aluminum: "99.7% min", Packing: "1 t bundles" },
  },
  {
    id: "hardwood",
    name: "Hardwood Pulp",
    category: "Pulp & Paper",
    origin: "Brazil",
    cert: "FSC",
    image: pulp,
    specs: { Grade: "BHKP", Brightness: "89% ISO", Packing: "250 kg bales" },
  },
  {
    id: "softwood",
    name: "Softwood Pulp",
    category: "Pulp & Paper",
    origin: "Canada",
    cert: "PEFC",
    image: pulp,
    specs: { Grade: "NBSK", Brightness: "90% ISO", Packing: "250 kg bales" },
  },
  {
    id: "soda",
    name: "Soda Ash Dense",
    category: "Glass",
    origin: "Türkiye",
    cert: "ISO 9001",
    image: soda,
    specs: { Grade: "Dense", Purity: "99.2% min", Packing: "1 t bags" },
  },
  {
    id: "dolomite",
    name: "Dolomite",
    category: "Glass",
    origin: "Oman",
    cert: "ISO 9001",
    image: dolomite,
    specs: { Grade: "Glass", MgO: "20% min", Packing: "1 t bags" },
  },
  {
    id: "rods",
    name: "Copper Rods",
    category: "LME Metals",
    origin: "UAE",
    cert: "ISO 9001",
    image: copper,
    specs: { Grade: "ETP", Diameter: "8 mm", Packing: "3 t coils" },
  },
  {
    id: "kraft",
    name: "Kraft Pulp",
    category: "Pulp & Paper",
    origin: "Finland",
    cert: "PEFC",
    image: pulp,
    specs: { Grade: "Unbleached", Dryness: "90%", Packing: "250 kg bales" },
  },
  {
    id: "light",
    name: "Soda Ash Light",
    category: "Glass",
    origin: "India",
    cert: "ISO 9001",
    image: soda,
    specs: { Grade: "Light", Purity: "99% min", Packing: "50 kg bags" },
  },
];
export const categories = [...new Set(products.map((p) => p.category))];
