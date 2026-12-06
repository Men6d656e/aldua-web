import Link from "next/link";
import { getPublishedProperties, getActiveSocieties } from "@/lib/db/queries";
import PropertyCard from "@/components/PropertyCard";

export default async function PropertiesPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const society = typeof sp.society === "string" ? sp.society : undefined;
  const size = sp.size ? Number(sp.size) : undefined;
  const price = typeof sp.price === "string" ? sp.price : undefined;
  let priceMin: number | undefined;
  let priceMax: number | undefined;
  if (price === "under30") { priceMax = 3000000; }
  else if (price === "30-50") { priceMin = 3000000; priceMax = 5000000; }
  else if (price === "50-75") { priceMin = 5000000; priceMax = 7500000; }
  else if (price === "75-100") { priceMin = 7500000; priceMax = 10000000; }
  else if (price === "above100") { priceMin = 10000000; }
  const sort = typeof sp.sort === "string" ? sp.sort : "newest";

  const [properties, societies] = await Promise.all([getPublishedProperties({ societySlug: society, size, priceMin, priceMax, sort }), getActiveSocieties()]);

  const sizes = Array.from(new Set(properties.map((p) => Number(p.marla)))).sort((a, b) => a - b);

  return (
    <div className="container-page py-10">
      <div className="mb-6">
        <h1 className="font-display text-3xl font-semibold tracking-tight">Available properties</h1>
        <p className="mt-1 text-sm text-ink/60">{properties.length} plots · Faisalabad</p>
      </div>

      <form method="get" className="mb-6 flex flex-wrap gap-3">
        <select name="society" defaultValue={society ?? ""} className="field">
          <option value="">All societies</option>
          {societies.map((s) => <option key={s.id} value={s.slug}>{s.name}</option>)}
        </select>
        <select name="size" defaultValue={size ? String(size) : ""} className="field">
          <option value="">All sizes</option>
          {sizes.map((s) => <option key={s} value={s}>{s} marla</option>)}
        </select>
        <select name="price" defaultValue={price ?? ""} className="field">
          <option value="">All prices</option>
          <option value="under30">Under 30 lac</option>
          <option value="30-50">30–50 lac</option>
          <option value="50-75">50–75 lac</option>
          <option value="75-100">75 lac – 1 crore</option>
          <option value="above100">Above 1 crore</option>
        </select>
        <select name="sort" defaultValue={sort} className="field">
          <option value="newest">Newest first</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
          <option value="size-asc">Size: small to large</option>
        </select>
        <button type="submit" className="btn-primary">Apply</button>
        {(society || size || price) ? <Link href="/properties" className="btn-ghost">Clear</Link> : null}
      </form>

      {properties.length === 0 ? (
        <div className="rounded-lg border p-8 text-center">
          <p className="text-ink/70">No properties match these filters.</p>
          <Link href="/properties" className="mt-3 inline-block underline">Clear filters</Link>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {properties.map((p) => <PropertyCard key={p.id} property={p as any} />)}
        </div>
      )}
    </div>
  );
}