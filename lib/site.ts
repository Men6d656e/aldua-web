/**
 * Single source of truth for the brand.
 *
 * The final company name is being decided; change `name` / `shortName` /
 * `domain` here and the whole site follows. Working choice: ALDUA Properties.
 */
export const site = {
  name: "ALDUA Properties",
  shortName: "ALDUA",
  tagline: "Property in Faisalabad, handled properly.",
  description:
    "Verified listings, real prices, and one accountable person from the first visit to the registry desk. Buy, sell and invest across Faisalabad.",
  domain: "alduaproperties.com",
  city: "Faisalabad",
  serviceRadiusKm: 100,
  phone: "+92 300 0000000",
  whatsapp: "923000000000",
  email: "hello@alduaproperties.com",
  address: "Faisalabad, Punjab, Pakistan",
  hours: "Mon–Sat, 10:00–20:00",
  registration: "FBR DNFBP registration: add when issued",
} as const;

export const nav = [
  { href: "/properties", label: "Buy" },
  { href: "/properties?purpose=rent", label: "Rent" },
  { href: "/projects", label: "Projects" },
  { href: "/sell", label: "Sell with us" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const whatsappHref = (message = "Assalam o Alaikum, I would like help with a property in Faisalabad.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
