import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getPropertyBySlug, getSimilarProperties } from "@/lib/db/queries";
import { formatPkrLac } from "@/lib/format";
import { whatsappHref, site } from "@/lib/site";
import PropertyCard from "@/components/PropertyCard";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const prop = await getPropertyBySlug(slug);
  if (!prop) return {};
  const title = `${prop.marla} Marla ${prop.type} in ${prop.society?.name ?? "Faisalabad"}`;
  const description = prop.description?.slice(0, 160) || `PKR ${prop.price} · ${prop.status} · ${prop.society?.name ?? ""}, Faisalabad`;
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

export default async function PropertyDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const prop = await getPropertyBySlug(slug);
  if (!prop) notFound();

  const similar = await getSimilarProperties(prop);

  const images = prop.images ?? [];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: prop.title,
    description: prop.description ?? undefined,
    url: `https://${site.domain}/properties/${prop.slug}`,
    image: images.map((i) => i.url),
    offers: {
      "@type": "Offer",
      price: prop.price,
      priceCurrency: "PKR",
      availability: prop.status === "sold" ? "https://schema.org/SoldOut" : "https://schema.org/InStock",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: prop.society?.city ?? "Faisalabad",
      addressCountry: "PK",
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="container-page py-10">
      <nav className="mb-4 text-sm text-ink/60">
        <Link href="/">Home</Link> / <Link href="/properties">Properties</Link> / {prop.title}
      </nav>

      <div className="grid gap-8 md:grid-cols-[1.4fr_1fr]">
        <div>
          {images[0] ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={images[0].url} alt={prop.title} className="aspect-[4/3] w-full rounded-lg object-cover" />
          ) : (
            <div className="aspect-[4/3] w-full rounded-lg bg-muted" />
          )}
          {images.length > 1 ? (
            <div className="mt-3 flex gap-2 overflow-x-auto">
              {images.slice(1).map((im, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={i} src={im.url} alt={prop.title} className="h-20 w-28 rounded object-cover" />
              ))}
            </div>
          ) : null}

          <h1 className="mt-6 font-display text-3xl font-semibold tracking-tight">{prop.title}</h1>
          <p className="mt-1 text-ink/60">{prop.society?.name}{prop.society?.city ? `, ${prop.society.city}` : ""}</p>
          <span className="mt-2 inline-block rounded-full bg-muted px-2.5 py-1 text-xs font-semibold capitalize">{prop.status}</span>

          <div className="mt-6">
            <h2 className="font-semibold">Key facts</h2>
            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-md border p-3"><p className="text-xs text-muted-foreground">Size</p><p className="font-semibold">{prop.marla} marla</p></div>
              <div className="rounded-md border p-3"><p className="text-xs text-muted-foreground">Type</p><p className="font-semibold">{prop.type}</p></div>
              <div className="rounded-md border p-3"><p className="text-xs text-muted-foreground">Possession</p><p className="font-semibold">{prop.possession ?? "—"}</p></div>
              <div className="rounded-md border p-3"><p className="text-xs text-muted-foreground">Corner</p><p className="font-semibold">{prop.corner ? "Yes" : "No"}</p></div>
            </div>
          </div>

          {prop.description ? (
            <div className="mt-6">
              <h2 className="font-semibold">About this plot</h2>
              <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-ink/70">{prop.description}</p>
            </div>
          ) : null}

          <div className="mt-6">
            <h2 className="font-semibold">What we check before listing</h2>
            <ul className="mt-2 space-y-1 text-sm text-ink/70">
              <li>✓ Ownership papers</li>
              <li>✓ Society approval</li>
              <li>✓ No duplicate sale</li>
            </ul>
          </div>

          {prop.society ? (
            <div className="mt-6">
              <h2 className="font-semibold">Location</h2>
              <a href={prop.society ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(prop.society.name + " " + prop.society.city)}` : "#"} target="_blank" rel="noreferrer" className="mt-2 inline-block text-sm text-clay underline">Open in Google Maps →</a>
            </div>
          ) : null}
        </div>

        <aside className="space-y-4">
          <div className="rounded-lg border p-5">
            <p className="font-display text-3xl font-semibold">{formatPkrLac(prop.price)}</p>
            {prop.pricePerMarla ? <p className="text-sm text-ink/60">{formatPkrLac(prop.pricePerMarla)} per marla</p> : null}
            <div className="mt-4 space-y-2">
              <a href={whatsappHref(`Assalam o Alaikum, I am interested in the ${prop.marla} Marla plot in ${prop.society?.name ?? ""} (ID ${prop.id}). Is it available?`)} target="_blank" rel="noreferrer" className="btn-primary w-full">WhatsApp about this plot</a>
              <a href={`tel:+923000000000`} className="btn-ghost w-full">Call</a>
              <Link href="/contact" className="btn-ghost w-full text-center">Book a visit</Link>
            </div>
            <p className="mt-3 text-xs text-ink/50">Reply in working hours · ✓ Documents checked · ✓ Free site visit · ✓ Transfer support</p>
          </div>
        </aside>
      </div>

      {similar.length ? (
        <section className="mt-12">
          <h2 className="font-display text-2xl font-semibold tracking-tight">Similar plots</h2>
          <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((p) => <PropertyCard key={p.id} property={p as any} />)}
          </div>
        </section>
      ) : null}
      </div>
    </>
  );
}