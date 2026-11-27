import Link from "next/link";
import ListingCard from "@/components/ListingCard";
import { featuredListings } from "@/data/listings";
import { site, whatsappHref } from "@/lib/site";

const trust = [
  { value: "1", label: "person accountable per deal" },
  { value: "0", label: "unverified files listed" },
  { value: "100 km", label: "service radius around Faisalabad" },
  { value: "24 h", label: "callback on every serious enquiry" },
];

const steps = [
  { title: "Tell us the brief", body: "Area, budget, purpose. Two minutes on WhatsApp is enough." },
  { title: "We shortlist three", body: "Three verified options, not thirty links. Papers checked before you visit." },
  { title: "Visit with context", body: "We walk the street, the access and the neighbours, not just the house." },
  { title: "Close at registry", body: "Token, transfer and dues handled with one person on the file." },
];

export default function HomePage() {
  return (
    <>
      <section className="border-b border-ink/10 bg-sand">
        <div className="container-page grid gap-10 py-16 md:grid-cols-[1.15fr_0.85fr] md:items-center md:py-24">
          <div>
            <p className="eyebrow">{site.city} · Buy · Sell · Invest</p>
            <h1 className="mt-4 max-w-xl font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">
              {site.tagline}
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-ink/70">
              Verified listings, real prices, and one accountable person from the first visit to
              the registry desk.
            </p>

            <form className="mt-8 grid gap-3 sm:grid-cols-[1.1fr_1fr_1fr_auto]" action="/properties">
              <label className="sr-only" htmlFor="area">Area</label>
              <input id="area" name="area" className="field" placeholder="Area (e.g. DHA Phase 6)" />
              <label className="sr-only" htmlFor="purpose">Purpose</label>
              <select id="purpose" name="purpose" className="field">
                <option value="sale">Buy</option>
                <option value="rent">Rent</option>
              </select>
              <label className="sr-only" htmlFor="budget">Budget</label>
              <select id="budget" name="budget" className="field">
                <option value="">Any budget</option>
                <option value="under-1cr">Under 1 Crore</option>
                <option value="1-3cr">1–3 Crore</option>
                <option value="3-6cr">3–6 Crore</option>
                <option value="6cr-plus">6 Crore+</option>
              </select>
              <button type="submit" className="btn-primary">Search</button>
            </form>

            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-ink/60">
              <a href={whatsappHref()} className="font-semibold text-clay underline underline-offset-4" target="_blank" rel="noreferrer">
                Or send your brief on WhatsApp
              </a>
              <Link href="/sell" className="underline underline-offset-4">Owners: get a free rate opinion</Link>
            </div>
          </div>

          <div className="card p-6">
            <p className="eyebrow">Why a shortlist, not a catalogue</p>
            <p className="mt-3 text-sm leading-relaxed text-ink/70">
              A portal with an empty catalogue cannot help you. We list only what we have seen and
              verified, and we tell you what we do not have yet.
            </p>
            <dl className="mt-6 grid grid-cols-2 gap-4">
              {trust.map((item) => (
                <div key={item.label} className="rounded-xl bg-sand/70 p-4">
                  <dt className="font-display text-2xl font-semibold text-ink">{item.value}</dt>
                  <dd className="mt-1 text-xs leading-snug text-ink/60">{item.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="container-page py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Featured</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight">A small, real shortlist</h2>
          </div>
          <Link href="/properties" className="text-sm font-semibold text-clay underline underline-offset-4">
            View all properties
          </Link>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredListings.map((listing) => (
            <ListingCard key={listing.slug} listing={listing} />
          ))}
        </div>
      </section>

      <section className="border-y border-ink/10 bg-white/50">
        <div className="container-page py-16">
          <p className="eyebrow">How it works</p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight">Four steps, no runaround</h2>
          <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <li key={step.title} className="card p-5">
                <span className="font-display text-2xl font-semibold text-brass">{index + 1}</span>
                <h3 className="mt-2 text-base font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/65">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-page py-16">
        <div className="card grid gap-6 p-8 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="eyebrow">Selling or investing?</p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight">
              Start with a rate opinion, not a listing fee.
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink/65">
              Tell us the area and we will tell you what comparable property is actually closing at.
              No obligation, no spam, no sharing your number with other dealers.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/sell" className="btn-primary">Get a free rate opinion</Link>
            <Link href="/contact" className="btn-ghost">Contact</Link>
          </div>
        </div>
      </section>
    </>
  );
}
