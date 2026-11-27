import type { Metadata } from "next";
import { site, whatsappHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "One phone number, one WhatsApp, one office. Talk to a real person about property in Faisalabad.",
};

export default function ContactPage() {
  return (
    <div className="container-page py-12">
      <p className="eyebrow">Contact</p>
      <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight">One number, one person.</h1>
      <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink/65">
        Tell us the area, the budget and the purpose. We will reply on WhatsApp, usually within the
        hour during working hours.
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <div className="space-y-4">
          <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="card block p-5 transition hover:border-brass/50">
            <p className="text-xs uppercase tracking-wide text-ink/40">Call</p>
            <p className="mt-1 text-lg font-semibold">{site.phone}</p>
          </a>
          <a href={whatsappHref()} target="_blank" rel="noreferrer" className="card block p-5 transition hover:border-brass/50">
            <p className="text-xs uppercase tracking-wide text-ink/40">WhatsApp</p>
            <p className="mt-1 text-lg font-semibold">{site.phone}</p>
          </a>
          <a href={`mailto:${site.email}`} className="card block p-5 transition hover:border-brass/50">
            <p className="text-xs uppercase tracking-wide text-ink/40">Email</p>
            <p className="mt-1 text-lg font-semibold">{site.email}</p>
          </a>
          <div className="card p-5">
            <p className="text-xs uppercase tracking-wide text-ink/40">Office</p>
            <p className="mt-1 text-sm font-medium">{site.address}</p>
            <p className="mt-1 text-sm text-ink/60">{site.hours}</p>
          </div>
        </div>

        <form className="card p-6" action="#" method="post">
          <h2 className="font-display text-2xl font-semibold">Send a message</h2>
          <div className="mt-5 grid gap-4">
            <div>
              <label className="label" htmlFor="name">Name</label>
              <input id="name" name="name" required className="field" placeholder="Full name" />
            </div>
            <div>
              <label className="label" htmlFor="phone">Phone / WhatsApp</label>
              <input id="phone" name="phone" required className="field" placeholder="03xx xxxxxxx" inputMode="tel" />
            </div>
            <div>
              <label className="label" htmlFor="message">What do you need?</label>
              <textarea id="message" name="message" rows={5} className="field" placeholder="Area, budget, buy/rent/invest, timeline." />
            </div>
          </div>
          <button type="submit" className="btn-primary mt-5 w-full">Send</button>
          <p className="mt-3 text-xs leading-relaxed text-ink/45">
            The form is not connected to a backend yet. WhatsApp is the fastest route until it is.
          </p>
        </form>
      </div>
    </div>
  );
}
