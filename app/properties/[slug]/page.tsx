import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Check, MapPin, MessageCircle, Phone } from "lucide-react";
import { getPropertyBySlug, getSimilarProperties, getSiteSettings } from "@/lib/db/queries";
import { formatPkr, formatPkrLac } from "@/lib/format";
import { whatsappHrefFor, telHref, site } from "@/lib/site";
import PropertyCard from "@/components/PropertyCard";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const prop = await getPropertyBySlug(slug);
  if (!prop) return {};
  const title = `${prop.marla} Marla plot in ${prop.society?.name ?? "Faisalabad"}`;
  const description =
    prop.description?.slice(0, 160) ||
    `${formatPkrLac(prop.price)} · ${prop.society?.name ?? "Faisalabad"}`;
  return {
    title,
    description,
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url: `https://${site.domain}/properties/${prop.slug}`,
      images: prop.images?.[0]?.url ? [{ url: prop.images[0].url }] : undefined,
      type: "website",
    },
  };
}

const statusMeta: Record<string, { label: string; className: string }> = {
  sold: { label: "Sold", className: "badge-sold" },
  booking: { label: "Booking", className: "badge-booking" },
  available: { label: "Available", className: "badge-available" },
};

export default async function PropertyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const prop = await getPropertyBySlug(slug);
  if (!prop) notFound();

  const [similar, settings] = await Promise.all([
    getSimilarProperties(prop),
    getSiteSettings(),
  ]);
  const images = prop.images ?? [];
  const status = statusMeta[prop.status] ?? statusMeta.available;
  const isSold = prop.status === "sold";

  const message = `Assalam o Alaikum, I am interested in the ${prop.marla} marla plot in ${
    prop.society?.name ?? "Faisalabad"
  } (ID ${prop.id}). Is it available?`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: prop.title,
    description: prop.description ?? undefined,
    url: `https://${site.domain}/properties/${prop.slug}`,
    image: images.map((image) => image.url),
    offers: {
      "@type": "Offer",
      price: prop.price,
      priceCurrency: "PKR",
      availability: isSold
        ? "https://schema.org/SoldOut"
        : "https://schema.org/InStock",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: prop.society?.city ?? "Faisalabad",
      addressCountry: "PK",
    },
  };

  const facts = [
    { label: "Size", value: `${prop.marla} marla` },
    { label: "Society", value: prop.society?.name ?? "Ask us" },
    { label: "City", value: prop.society?.city ?? "Faisalabad" },
    { label: "Status", value: status.label },
  ];

  const mapQuery = `${prop.society?.name ?? ""} ${prop.society?.city ?? "Faisalabad"}`;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="container-page py-8 pb-24 md:py-12 md:pb-12">
        <nav className="mb-5 text-sm text-ink-muted" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-brand">
            Home
          </Link>{" "}
          /{" "}
          <Link href="/properties" className="hover:text-brand">
            Properties
          </Link>{" "}
          / <span className="text-ink">{prop.title}</span>
        </nav>

        <div className="grid gap-8 md:grid-cols-[1.35fr_1fr]">
          <div>
            <div className="overflow-hidden rounded-[14px] border border-line bg-brand-soft">
              {images[0] ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={images[0].url}
                  alt={images[0].alt || prop.title}
                  className="aspect-[4/3] w-full object-cover"
                />
              ) : (
                <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-2">
                  <span className="font-display text-6xl font-semibold text-brand/30">A</span>
                  <span className="text-sm font-medium text-brand/70">
                    {prop.society?.name ?? "ALDUA Properties"}
                  </span>
                </div>
              )}
            </div>

            {images.length > 1 ? (
              <div className="mt-3 flex gap-2 overflow-x-auto no-scrollbar">
                {images.slice(1).map((image, index) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={`${image.url}-${index}`}
                    src={image.url}
                    alt={image.alt || `${prop.title} photo ${index + 2}`}
                    className="h-16 w-20 shrink-0 rounded-[8px] border border-line object-cover"
                  />
                ))}
              </div>
            ) : null}

            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className={status.className}>{status.label}</span>
              <span className="badge-size">{prop.marla} Marla</span>
            </div>

            <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              {prop.title}
            </h1>
            <p className="mt-2 flex items-center gap-1.5 text-sm text-ink-muted">
              <MapPin className="h-4 w-4 text-brand" aria-hidden="true" />
              {prop.society?.name ?? ""}
              {prop.society?.city ? `, ${prop.society.city}` : ""}
            </p>

            <div className="mt-6">
              <h2 className="text-base font-semibold">Key facts</h2>
              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {facts.map((fact) => (
                  <div key={fact.label} className="rounded-[10px] border border-line p-3">
                    <p className="text-xs text-ink-muted">{fact.label}</p>
                    <p className="mt-0.5 text-sm font-semibold capitalize">{fact.value}</p>
                  </div>
                ))}
              </div>
            </div>

            {prop.description ? (
              <div className="mt-7">
                <h2 className="text-base font-semibold">About this plot</h2>
                <p className="mt-2 whitespace-pre-line text-[15px] leading-[1.7] text-ink-muted">
                  {prop.description}
                </p>
              </div>
            ) : null}

            <div className="mt-7">
              <h2 className="text-base font-semibold">What we check before listing</h2>
              <ul className="mt-2 grid gap-2 text-sm text-ink-muted sm:grid-cols-3">
                {["Ownership papers", "Society approval", "No duplicate sale"].map(
                  (item) => (
                    <li key={item} className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-brand" aria-hidden="true" />
                      {item}
                    </li>
                  ),
                )}
              </ul>
            </div>

            <div className="mt-7">
              <h2 className="text-base font-semibold">Location</h2>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`}
                target="_blank"
                rel="noreferrer"
                className="link-brand mt-2 inline-block text-sm"
              >
                Open {prop.society?.name ?? "the location"} in Google Maps →
              </a>
            </div>
          </div>

          <aside className="hidden md:block">
            <div className="card sticky top-20 p-5">
              <p className="font-display text-3xl font-semibold tracking-tight">
                {formatPkrLac(prop.price)}
              </p>
              <p className="mt-1 text-sm text-ink-muted">{formatPkr(prop.price)}</p>
              {prop.pricePerMarla ? (
                <p className="text-sm text-ink-muted">
                  {formatPkrLac(prop.pricePerMarla)} per marla
                </p>
              ) : null}

              <div className="mt-5 grid gap-2">
                {isSold ? (
                  <Link href="#similar" className="btn-primary">
                    This plot is sold — see similar plots
                  </Link>
                ) : (
                  <a
                    href={whatsappHrefFor(settings.whatsapp, message)}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    WhatsApp about this plot
                  </a>
                )}
                <a
                  href={telHref(settings.phone)}
                  className="btn-ghost"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call {settings.phone}
                </a>
                <Link href="/contact" className="btn-ghost">
                  Book a visit
                </Link>
              </div>

              <div className="mt-4 grid gap-1.5 border-t border-line pt-4 text-xs text-ink-muted">
                <p>Reply in working hours</p>
                <p className="flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                  Documents checked
                </p>
                <p className="flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                  Free site visit
                </p>
                <p className="flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                  Transfer support
                </p>
              </div>
            </div>
          </aside>
        </div>

        {similar.length ? (
          <section id="similar" className="mt-12 scroll-mt-24">
            <h2 className="font-display text-2xl font-semibold tracking-tight">
              Similar plots
            </h2>
            <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {similar.map((item) => (
                <PropertyCard
                  key={item.id}
                  property={item}
                  whatsapp={settings.whatsapp}
                />
              ))}
            </div>
          </section>
        ) : null}
      </div>

      {/* Mobile price + WhatsApp bar (A6 §9.2) */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-background p-3 md:hidden">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="font-display text-xl font-semibold">{formatPkrLac(prop.price)}</p>
            <p className="text-xs text-ink-muted">{prop.marla} marla · {status.label}</p>
          </div>
          {isSold ? (
            <Link href="#similar" className="btn-primary !min-h-11 shrink-0 !px-4 !py-2 text-xs">
              See similar
            </Link>
          ) : (
            <a
              href={whatsappHrefFor(settings.whatsapp, message)}
              target="_blank"
              rel="noreferrer"
              className="btn-primary !min-h-11 shrink-0 !px-4 !py-2 text-xs"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp
            </a>
          )}
        </div>
      </div>
    </>
  );
}
