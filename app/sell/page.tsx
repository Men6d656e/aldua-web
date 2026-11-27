import type { Metadata } from "next";
import { site, whatsappHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sell with us — free rate opinion",
  description:
    "Get a free rate opinion from closing data in your area, a clean file for serious buyers, and a sale handled from token to registry.",
};

export default function SellPage() {
  return (
    <div className="container-page grid gap-10 py-12 lg:grid-cols-[0.9fr_1.1fr]">
      <div>
        <p className="eyebrow">For owners</p>
        <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight">
          Start with a rate opinion, not a listing fee.
        </h1>
        <p className="mt-4 max-w-lg text-sm leading-relaxed text-ink/70">
          Tell us the area and the property. We will tell you what comparable property is actually
          closing at, what paperwork is missing, and whether now is the right time to list.
        </p>

        <ul className="mt-8 space-y-4">
          {[
            "Free rate opinion before you list — priced from closing rates, not neighbours' asking prices.",
            "Buyer and payment checks so the token does not become a dispute.",
            "One person on the file from token to registry, including dues and utilities.",
            "No sharing your number with other dealers.",
          ].map((item) => (
            <li key={item} className="flex gap-3 text-sm leading-relaxed text-ink/70">
              <span className="mt-0.5 text-brass">✓</span>
              {item}
            </li>
          ))}
        </ul>

        <div className="card mt-8 p-5">
          <p className="text-sm font-semibold">Prefer to talk?</p>
          <p className="mt-1 text-sm text-ink/60">
            WhatsApp {site.phone} or email {site.email}.
          </p>
          <a href={whatsappHref("Assalam o Alaikum, I want a free rate opinion for my property.")} className="btn-accent mt-4" target="_blank" rel="noreferrer">
            Message on WhatsApp
          </a>
        </div>
      </div>

      <form className="card p-6" action="#" method="post">
        <h2 className="font-display text-2xl font-semibold">Property details</h2>
        <p className="mt-1 text-sm text-ink/55">Two required fields. We call back within 24 hours.</p>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="name">Your name</label>
            <input id="name" name="name" required className="field" placeholder="Full name" />
          </div>
          <div>
            <label className="label" htmlFor="phone">Phone / WhatsApp</label>
            <input id="phone" name="phone" required className="field" placeholder="03xx xxxxxxx" inputMode="tel" />
          </div>
          <div className="sm:col-span-2">
            <label className="label" htmlFor="area">Area</label>
            <input id="area" name="area" required className="field" placeholder="e.g. DHA Phase 6, Citi Housing" />
          </div>
          <div>
            <label className="label" htmlFor="type">Property type</label>
            <select id="type" name="type" className="field">
              <option>House</option>
              <option>Plot</option>
              <option>Flat</option>
              <option>Shop</option>
              <option>Office</option>
            </select>
          </div>
          <div>
            <label className="label" htmlFor="marla">Size (Marla)</label>
            <input id="marla" name="marla" className="field" placeholder="e.g. 5" inputMode="decimal" />
          </div>
          <div>
            <label className="label" htmlFor="expectation">Expected price</label>
            <input id="expectation" name="expectation" className="field" placeholder="PKR" inputMode="numeric" />
          </div>
          <div>
            <label className="label" htmlFor="timeline">Timeline</label>
            <select id="timeline" name="timeline" className="field">
              <option>Just checking the rate</option>
              <option>Within 1 month</option>
              <option>1–3 months</option>
              <option>3+ months</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="label" htmlFor="notes">Anything we should know?</label>
            <textarea id="notes" name="notes" rows={4} className="field" placeholder="Possession, file status, tenant, anything relevant." />
          </div>
        </div>

        <button type="submit" className="btn-primary mt-5 w-full">Request my rate opinion</button>
        <p className="mt-3 text-xs leading-relaxed text-ink/45">
          This form is not connected to a backend yet. Until it is, sending the same details on
          WhatsApp is the fastest route.
        </p>
      </form>
    </div>
  );
}
