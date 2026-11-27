import type { Metadata } from "next";
import ListingCard from "@/components/ListingCard";
import { listings, type Purpose } from "@/data/listings";
import { whatsappHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Properties for sale and rent",
  description:
    "Verified houses, plots, flats, shops and offices in Faisalabad. Real prices, Marla-based filters and a WhatsApp CTA on every listing.",
};

type SearchParams = Promise<{ purpose?: string; area?: string; type?: string }>;

export default async function PropertiesPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const purpose = params.purpose === "rent" ? "rent" : params.purpose === "sale" ? "sale" : undefined;
  const area = params.area?.toLowerCase().trim();
  const type = params.type?.toLowerCase().trim();

  const results = listings.filter((listing) => {
    if (purpose && listing.purpose !== (purpose as Purpose)) return false;
    if (area && !listing.area.toLowerCase().includes(area)) return false;
    if (type && listing.type.toLowerCase() !== type) return false;
    return true;
  });

  return (
    <div className="container-page py-12">
      <p className="eyebrow">Inventory</p>
      <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight">Properties in Faisalabad</h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink/65">
        Only listings we have seen and verified. If the list is short, that is deliberate — tell us
        what you need and we will source it.
      </p>

      <form className="card mt-8 grid gap-3 p-4 sm:grid-cols-[1fr_1fr_1fr_auto]">
        <div>
          <label className="label" htmlFor="area">Area</label>
          <input id="area" name="area" defaultValue={params.area ?? ""} className="field" placeholder="DHA, Citi Housing…" />
        </div>
        <div>
          <label className="label" htmlFor="purpose">Purpose</label>
          <select id="purpose" name="purpose" defaultValue={purpose ?? ""} className="field">
            <option value="">Buy or rent</option>
            <option value="sale">Buy</option>
            <option value="rent">Rent</option>
          </select>
        </div>
        <div>
          <label className="label" htmlFor="type">Type</label>
          <select id="type" name="type" defaultValue={params.type ?? ""} className="field">
            <option value="">Any type</option>
            <option value="House">House</option>
            <option value="Plot">Plot</option>
            <option value="Flat">Flat</option>
            <option value="Shop">Shop</option>
            <option value="Office">Office</option>
          </select>
        </div>
        <div className="flex items-end">
          <button className="btn-primary w-full" type="submit">Apply</button>
        </div>
      </form>

      <p className="mt-6 text-sm font-medium text-ink/60">
        {results.length} {results.length === 1 ? "property" : "properties"} found
      </p>

      {results.length > 0 ? (
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((listing) => (
            <ListingCard key={listing.slug} listing={listing} />
          ))}
        </div>
      ) : (
        <div className="card mt-5 p-10 text-center">
          <h2 className="font-display text-2xl font-semibold">Nothing matches that brief yet.</h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink/65">
            We would rather show you three real options than thirty dead links. Send the brief and
            we will source it in the areas we cover.
          </p>
          <a
            href={whatsappHref("Assalam o Alaikum, I am looking for a property in Faisalabad.")}
            className="btn-accent mt-6"
            target="_blank"
            rel="noreferrer"
          >
            Send your brief on WhatsApp
          </a>
        </div>
      )}
    </div>
  );
}
