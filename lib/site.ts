/**
 * Single source of truth for the brand.
 *
 * Working choice: ALDUA Properties. Change `name` / `shortName` / `domain`
 * here and the whole site follows.
 */
export const site = {
  name: "ALDUA Properties",
  shortName: "ALDUA",
  tagline: "Plots in Faisalabad, handled properly.",
  description:
    "Plots in Shafi Villas and around Faisalabad with clear prices, checked papers, and WhatsApp-first help from the first visit to the transfer.",
  domain: "alduaproperties.com",
  city: "Faisalabad",
  serviceRadiusKm: 100,
  phone: "+92 300 0000000",
  whatsapp: "923000000000",
  email: "hello@alduaproperties.com",
  address: "Faisalabad, Punjab, Pakistan",
  hours: "Mon–Sat, 10:00–20:00 · Sunday closed",
  registration: "FBR DNFBP registration: add when issued",
  socials: {
    facebook: "",
    instagram: "",
    youtube: "",
  },
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/properties", label: "Properties" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const whatsappHref = (
  message = "Assalam o Alaikum, I would like help with a plot in Faisalabad.",
) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;

export const mapHref = (query: string = site.address) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
