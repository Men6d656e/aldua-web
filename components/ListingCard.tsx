import Link from "next/link";
import type { Listing } from "@/data/listings";
import { marlaToSqft } from "@/data/listings";
import { whatsappHref } from "@/lib/site";

export default function ListingCard({ listing }: { listing: Listing }) {
  return (
    <article className="card overflow-hidden">
      <div className="relative flex h-40 items-end bg-gradient-to-br from-ink via-ink-soft to-brass/70 p-4">
        <span className="absolute left-4 top-4 rounded-full bg-sand/90 px-2.5 py-1 text-[11px] font-semibold text-ink">
          {listing.status}
        </span>
        <span className="text-xs font-medium uppercase tracking-wide text-sand/70">
          {listing.type} · {listing.marla} Marla · {marlaToSqft(listing.marla)} sqft
        </span>
      </div>

      <div className="space-y-4 p-5">
        <div>
          <p className="font-display text-2xl font-semibold tracking-tight">{listing.priceLabel}</p>
          <p className="text-xs text-ink/55">{listing.perMarlaLabel}</p>
        </div>
        <div>
          <h3 className="text-base font-semibold leading-snug">{listing.title}</h3>
          <p className="mt-1 text-sm text-ink/60">
            {listing.area}, {listing.purpose === "rent" ? "for rent" : "for sale"}
          </p>
        </div>
        <div className="flex items-center gap-2 pt-1">
          <Link href={`/properties/${listing.slug}`} className="btn-ghost flex-1 !py-2.5 text-xs">
            Details
          </Link>
          <a
            href={whatsappHref(`Assalam o Alaikum, I am interested in: ${listing.title} (${listing.priceLabel}).`)}
            target="_blank"
            rel="noreferrer"
            className="btn-primary flex-1 !py-2.5 text-xs"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}
