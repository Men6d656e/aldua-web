import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { site, whatsappHrefFor } from "@/lib/site";
import { formatPkrLac } from "@/lib/format";

type Property = {
  id: string;
  title: string;
  slug: string;
  type: string;
  status: string;
  marla: string;
  price: number;
  pricePerMarla: number | null;
  corner: boolean;
  parkFacing: boolean;
  possession: string | null;
  society?: { name: string; slug: string; city: string } | null;
  images?: { url: string; alt?: string | null }[];
};

const statusMeta: Record<string, { label: string; className: string }> = {
  sold: { label: "Sold", className: "badge-sold" },
  booking: { label: "Booking", className: "badge-booking" },
  available: { label: "Available", className: "badge-available" },
};

export default function PropertyCard({
  property: p,
  variant = "grid",
  whatsapp,
}: {
  property: Property;
  variant?: "grid" | "list";
  whatsapp?: string;
}) {
  const image = p.images?.[0];
  const status = statusMeta[p.status] ?? statusMeta.available;
  const facts = [
    `${p.marla} marla`,
    p.corner ? "Corner" : null,
    p.parkFacing ? "Park-facing" : null,
    p.possession ?? null,
  ]
    .filter(Boolean)
    .slice(0, 3)
    .join(" · ");

  const message = `Assalam o Alaikum, I am interested in the ${p.marla} marla plot in ${
    p.society?.name ?? "Faisalabad"
  } (ID ${p.id}). Is it available?`;

  const media = (
    <div className="relative aspect-[4/3] overflow-hidden bg-brand-soft">
      {image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={image.url}
          alt={image.alt || p.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      ) : (
        <div className="flex h-full flex-col items-center justify-center gap-1 text-center">
          <span className="font-display text-3xl font-semibold text-brand/40">A</span>
          <span className="px-4 text-xs font-medium text-brand/70">
            {p.society?.name ?? "ALDUA Properties"}
          </span>
        </div>
      )}
      <span className={`absolute left-3 top-3 ${status.className}`}>{status.label}</span>
      <span className="absolute right-3 top-3 badge-size">{p.marla} Marla</span>
    </div>
  );

  if (variant === "list") {
    return (
      <article className="card card-hover group overflow-hidden md:flex">
        <Link
          href={`/properties/${p.slug}`}
          className="block md:w-64 md:shrink-0"
          aria-label={`View ${p.title}`}
        >
          {media}
        </Link>

        <div className="flex flex-1 flex-col gap-4 p-5 md:flex-row md:items-center md:justify-between">
          <div className="min-w-0">
            <p className="font-display text-2xl font-semibold tracking-tight">
              {formatPkrLac(p.price)}
            </p>
            {p.pricePerMarla ? (
              <p className="text-xs text-ink-muted">
                {formatPkrLac(p.pricePerMarla)} per marla
              </p>
            ) : null}
            <h3 className="mt-2 line-clamp-1 text-base font-semibold leading-snug">
              {p.title}
            </h3>
            <p className="mt-1 text-sm text-ink-muted">
              {p.society?.name ?? ""}
              {p.society?.city ? `, ${p.society.city}` : ""}
            </p>
            {facts ? <p className="mt-2 text-xs text-ink-muted">{facts}</p> : null}
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <Link
              href={`/properties/${p.slug}`}
              className="btn-ghost !min-h-10 !px-3 !py-2 text-xs"
            >
              Details
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <a
              href={whatsappHrefFor(whatsapp ?? site.whatsapp, message)}
              target="_blank"
              rel="noreferrer"
              className="btn-primary !min-h-10 !px-3 !py-2 text-xs"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              WhatsApp
            </a>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="card card-hover group flex h-full flex-col overflow-hidden">
      <Link href={`/properties/${p.slug}`} aria-label={`View ${p.title}`}>
        {media}
      </Link>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <p className="font-display text-2xl font-semibold tracking-tight">
            {formatPkrLac(p.price)}
          </p>
          {p.pricePerMarla ? (
            <p className="text-xs text-ink-muted">
              {formatPkrLac(p.pricePerMarla)} per marla
            </p>
          ) : null}
        </div>

        <div>
          <h3 className="line-clamp-2 min-h-[2.8rem] text-base font-semibold leading-snug">
            {p.title}
          </h3>
          <p className="mt-1 text-sm text-ink-muted">
            {p.society?.name ?? ""}
            {p.society?.city ? `, ${p.society.city}` : ""}
          </p>
        </div>

        <p className="line-clamp-1 text-xs text-ink-muted">{facts}</p>

        <div className="mt-auto flex items-center gap-2 pt-2">
          <Link
            href={`/properties/${p.slug}`}
            className="btn-ghost flex-1 !min-h-10 !py-2 text-xs"
          >
            View details
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <a
            href={whatsappHrefFor(whatsapp ?? site.whatsapp, message)}
            target="_blank"
            rel="noreferrer"
            className="btn-primary flex-1 !min-h-10 !py-2 text-xs"
            aria-label={`WhatsApp about ${p.title}`}
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}
