import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "A Faisalabad property agency built around verified listings, honest rates and one accountable person per deal.",
};

export default function AboutPage() {
  return (
    <div className="container-page py-12">
      <p className="eyebrow">About</p>
      <h1 className="mt-2 max-w-2xl font-display text-4xl font-semibold leading-tight tracking-tight">
        A property agency that would rather say “we don’t have it yet” than waste your visit.
      </h1>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-5 text-sm leading-relaxed text-ink/70">
          <p>
            {site.name} is a real-estate agency working in {site.city} and within roughly{" "}
            {site.serviceRadiusKm} km of it. We buy, sell, rent and advise on residential and
            commercial property.
          </p>
          <p>
            Most of this market runs on phone calls, memory and screenshots. We are building the
            opposite: a written record of every property we represent, the rate it is actually
            closing at, and the person accountable for it.
          </p>
          <p>
            We do not publish a catalogue we cannot verify. If a page shows three properties, it is
            because those three exist and we have seen them. The rest we source against your brief.
          </p>

          <div>
            <h2 className="font-display text-xl font-semibold text-ink">How we earn</h2>
            <p className="mt-2">
              Commission on completed transactions, agreed in writing before we start. We do not
              charge for a rate opinion, and we do not take a fee from both sides without telling
              you.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-semibold text-ink">What we refuse to do</h2>
            <ul className="mt-2 space-y-2">
              {[
                "List a file we have not checked.",
                "Share your number with other dealers.",
                "Quote a rate we cannot support with comparable closings.",
                "Promise a timeline the registry does not support.",
              ].map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="text-clay">×</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <aside className="card h-fit p-6">
          <p className="eyebrow">The facts</p>
          <dl className="mt-4 space-y-4 text-sm">
            <div>
              <dt className="text-xs uppercase tracking-wide text-ink/40">City</dt>
              <dd className="font-medium">{site.city}, Punjab</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-ink/40">Service radius</dt>
              <dd className="font-medium">{site.serviceRadiusKm} km</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-ink/40">Office</dt>
              <dd className="font-medium">{site.address}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-ink/40">Hours</dt>
              <dd className="font-medium">{site.hours}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-ink/40">Registration</dt>
              <dd className="font-medium">{site.registration}</dd>
            </div>
          </dl>
          <Link href="/contact" className="btn-primary mt-6 w-full">Talk to us</Link>
        </aside>
      </div>
    </div>
  );
}
