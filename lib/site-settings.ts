import { getSiteSettings } from "@/lib/db/queries";
import { site } from "@/lib/site";

/**
 * The public shell (header/footer) and public pages read contact details from
 * the database so an edit in Admin → Settings shows up everywhere.
 *
 * Falls back to the static defaults if the database is unreachable, which also
 * keeps `next build` working before the database is up.
 */
export type PublicSettings = {
  whatsapp: string;
  phone: string;
  email: string;
  address: string;
  hours: string;
  facebook: string;
  instagram: string;
  youtube: string;
  mapUrl: string;
  heroTitle: string;
  heroSubline: string;
  heroImage: string;
  ownerName: string;
  ownerTitle: string;
  ownerQuote: string;
  ownerPhoto: string;
};

const fallback: PublicSettings = {
  whatsapp: site.whatsapp,
  phone: site.phone,
  email: site.email,
  address: site.address,
  hours: site.hours,
  facebook: site.socials.facebook,
  instagram: site.socials.instagram,
  youtube: site.socials.youtube,
  mapUrl: "",
  heroTitle: "Plots in Shafi Villas, from 3 to 10 marla.",
  heroSubline:
    "See the plot, the price, and the papers before you decide. We help with the visit and the transfer.",
  heroImage: "",
  ownerName: "ALDUA Owner",
  ownerTitle: "Founder",
  ownerQuote:
    "We show you the plot, the papers, and the price before you decide.",
  ownerPhoto: "",
};

function pick(value: string | null | undefined, key: keyof PublicSettings) {
  const clean = value?.trim();
  return clean ? clean : fallback[key];
}

export async function getPublicSettings(): Promise<PublicSettings> {
  try {
    const settings = await getSiteSettings();
    return {
      whatsapp: pick(settings.whatsapp, "whatsapp"),
      phone: pick(settings.phone, "phone"),
      email: pick(settings.email, "email"),
      address: pick(settings.address, "address"),
      hours: pick(settings.hours, "hours"),
      facebook: settings.facebook?.trim() ?? "",
      instagram: settings.instagram?.trim() ?? "",
      youtube: settings.youtube?.trim() ?? "",
      mapUrl: settings.mapUrl?.trim() ?? "",
      heroTitle: pick(settings.heroTitle, "heroTitle"),
      heroSubline: pick(settings.heroSubline, "heroSubline"),
      heroImage: settings.heroImage?.trim() ?? "",
      ownerName: pick(settings.ownerName, "ownerName"),
      ownerTitle: pick(settings.ownerTitle, "ownerTitle"),
      ownerQuote: pick(settings.ownerQuote, "ownerQuote"),
      ownerPhoto: settings.ownerPhoto?.trim() ?? "",
    };
  } catch (error) {
    console.error("[public settings] falling back to defaults", error);
    return fallback;
  }
}
