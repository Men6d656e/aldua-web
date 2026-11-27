import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { listings, marlaToSqft } from "@/data/listings";
import { site, whatsappHref } from "@/lib/site";

export function generateStaticParams() {
  return listings.map((listing) => ({ slug: listing.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const listing = listings.find((item) => item.slug === slug);
  if (!listing) return { title: "Property not found" };
  return {
    title: `${listing.title} — ${listing.priceLabel}`,
    description: listing.summary,
  };
}

export default async function ListingPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const listing = listings.find((item) => item.slug === slug);
  if (!listing) notFound();

  const facts = [
    { label: "Type", value: listing.type },
    { label: "Area", value: `${listing.marla} Marla (${marlaToSqft(listing.marla)} sqft)` },
    ...(listing.bedrooms ? [{ label: "Bedrooms", value: String(listing.bedrooms) }] : []),
    ...(listing.bathrooms ? [{ label: "Bathrooms", value: String(listing.bathrooms) }] : []),
    { label: "Purpose", value: listing.purpose === "rent" ? "Rent" : "Sale" },
    { label: "Status", value: listing.status },
  ];

  return (
    <div className="container-page py-10">
      <nav className="text-xs text-ink/50" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-ink">Home</Link>
        <span className="px-2">/</span>
        <Link href="/properties" className="hover:text-ink">Properties</Link>
        <span className="px-2">/</span>
        <span className="text-ink/70">{listing.title}</span>
      </nav>

      <div className="mt-5 grid gap-8 lg:grid-cols-[1.4fr_0.6fr]">
        <div>
          <div className="flex h-64 items-end rounded-2xl bg-gradient-to-br from-ink via-ink-soft to-brass/70 p-6">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-sand/70">
              Photo walkthrough added with the real inventory
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1 className="font-display text-3xl font-semibold tracking-tight">{listing.title}</h1>
              <p className="mt-1 text-sm text-ink/60">{listing.area}, {site.city}</p>
            </div>
            <div className="text-right">
              <p className="font-display text-3xl font-semibold">{listing.priceLabel}</p>
              <p className="text-xs text-ink/55">{listing.perMarlaLabel}</p>
            </div>
          </div>

          <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {facts.map((fact) => (
              <div key={fact.label} className="rounded-xl border border-ink/10 bg-white/70 p-4">
                <dt className="text-[11px] font-semibold uppercase tracking-wide text-ink/45">{fact.label}</dt>
                <dd className="mt-1 text-sm font-medium">{fact.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8">
            <h2 className="font-display text-xl font-semibold">About this property</h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink/70">{listing.summary}</p>
          </div>

          <div className="mt-6">
            <h2 className="font-display text-xl font-semibold">What we checked</h2>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {listing.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-sm text-ink/70">
                  <span className="mt-0.5 text-brass">✓</span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="card p-6">
            <p className="eyebrow">Book a visit</p>
            <p className="mt-2 text-sm leading-relaxed text-ink/65">
              Three slots, one tap. We confirm on WhatsApp within the hour during working hours.
            </p>
            <a
              href={whatsappHref(`Assalam o Alaikum, I would like to book a visit for: ${listing.title} (${listing.priceLabel}).`)}
              className="btn-accent mt-4 w-full"
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp about this property
            </a>
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="btn-ghost mt-2 w-full">
              Call {site.phone}
            </a>
            <p className="mt-4 border-t border-ink/10 pt-4 text-xs leading-relaxed text-ink/50">
              We do not share your number with other dealers. One person owns this file from enquiry
              to registry.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
