/**
 * SAMPLE INVENTORY — replace with real listings before launch.
 * Twelve real listings beat a claimed catalogue; keep this file as the
 * single place the site reads inventory from until the CRM is wired in.
 */
export type Purpose = "sale" | "rent";

export type Listing = {
  slug: string;
  title: string;
  area: string;
  purpose: Purpose;
  type: "House" | "Plot" | "Shop" | "Office" | "Flat";
  marla: number;
  bedrooms?: number;
  bathrooms?: number;
  price: number;
  priceLabel: string;
  perMarlaLabel: string;
  status: "New" | "Resale" | "Booking open";
  summary: string;
  features: string[];
};

export const listings: Listing[] = [
  {
    slug: "5-marla-house-dha-phase-6",
    title: "5 Marla house, DHA Phase 6",
    area: "DHA Phase 6",
    purpose: "sale",
    type: "House",
    marla: 5,
    bedrooms: 3,
    bathrooms: 4,
    price: 21500000,
    priceLabel: "PKR 2.15 Crore",
    perMarlaLabel: "PKR 43 Lac / Marla",
    status: "New",
    summary:
      "Corner house on a 30-foot street, west-open, with covered parking for two cars. Clean file, possession on transfer.",
    features: ["Corner plot", "West open", "2-car parking", "Possession on transfer"],
  },
  {
    slug: "10-marla-house-citi-housing",
    title: "10 Marla house, Citi Housing",
    area: "Citi Housing",
    purpose: "sale",
    type: "House",
    marla: 10,
    bedrooms: 4,
    bathrooms: 5,
    price: 42000000,
    priceLabel: "PKR 4.20 Crore",
    perMarlaLabel: "PKR 42 Lac / Marla",
    status: "Resale",
    summary:
      "Double-storey family home near the main boulevard, with a front lawn, servant quarter and all dues cleared.",
    features: ["Front lawn", "Servant quarter", "Dues cleared", "Near main boulevard"],
  },
  {
    slug: "7-marla-plot-wapda-city",
    title: "7 Marla residential plot, Wapda City",
    area: "Wapda City",
    purpose: "sale",
    type: "Plot",
    marla: 7,
    price: 9800000,
    priceLabel: "PKR 98 Lac",
    perMarlaLabel: "PKR 14 Lac / Marla",
    status: "New",
    summary:
      "Block J plot with clear boundaries and immediate transfer. Suitable for a 5 Marla build with a side garden.",
    features: ["Block J", "Immediate transfer", "Clear boundaries"],
  },
  {
    slug: "2-bed-flat-madina-town",
    title: "2-bed flat, Madina Town",
    area: "Madina Town",
    purpose: "rent",
    type: "Flat",
    marla: 3,
    bedrooms: 2,
    bathrooms: 2,
    price: 65000,
    priceLabel: "PKR 65,000 / month",
    perMarlaLabel: "PKR 21,667 / Marla / month",
    status: "New",
    summary:
      "Second-floor flat with lift access, separate meter and one covered parking space. Family-only building.",
    features: ["Lift", "Separate meter", "Covered parking", "Family building"],
  },
  {
    slug: "shop-d-ground",
    title: "Ground-floor shop, D Ground",
    area: "D Ground",
    purpose: "rent",
    type: "Shop",
    marla: 2,
    price: 180000,
    priceLabel: "PKR 1.8 Lac / month",
    perMarlaLabel: "PKR 90,000 / Marla / month",
    status: "New",
    summary:
      "High-footfall shop on the main D Ground road with a glass frontage, 3-phase meter and washroom.",
    features: ["Main road frontage", "3-phase meter", "Washroom", "High footfall"],
  },
  {
    slug: "1-kanal-house-canal-road",
    title: "1 Kanal house, Canal Road",
    area: "Canal Road",
    purpose: "sale",
    type: "House",
    marla: 20,
    bedrooms: 5,
    bathrooms: 6,
    price: 95000000,
    priceLabel: "PKR 9.50 Crore",
    perMarlaLabel: "PKR 47.5 Lac / Marla",
    status: "Resale",
    summary:
      "Architect-designed house with a basement, two kitchens and a rooftop terrace. Video walkthrough available on request.",
    features: ["Basement", "Two kitchens", "Rooftop terrace", "Video walkthrough"],
  },
];

export const featuredListings = listings.slice(0, 3);

export const marlaToSqft = (marla: number) => Math.round(marla * 272.25);

export const formatPkr = (value: number) =>
  new Intl.NumberFormat("en-PK", { style: "currency", currency: "PKR", maximumFractionDigits: 0 }).format(value);
