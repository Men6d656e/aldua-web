import { Check, MessageCircle, Phone } from "lucide-react";
import { getSiteSettings } from "@/lib/db/queries";
import { whatsappHrefFor, telHref } from "@/lib/site";

export const dynamic = "force-dynamic";

const checks = [
  {
    title: "Visit",
    detail: "We stand on the plot with you before any payment is discussed.",
  },
  {
    title: "Papers",
    detail: "Ownership, society approval, and duplicate-sale checks are reviewed.",
  },
  {
    title: "Price and transfer",
    detail: "The price and the process are explained, then we help with the transfer.",
  },
];

export default async function AboutPage() {
  const settings = await getSiteSettings();

  return (
    <div className="container-page py-10 md:py-14">
      <div className="max-w-2xl">
        <p className="eyebrow">About ALDUA</p>
        <h1 className="mt-2 font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
          A local property agency in Faisalabad.
        </h1>
        <p className="mt-4 text-[16px] leading-[1.7] text-ink-muted">
          We sell plots in societies we can show you, at prices we can explain,
          with the papers checked before you decide.
        </p>
      </div>

      <section className="mt-10 grid gap-5 md:grid-cols-3">
        <div className="card p-6">
          <h2 className="font-display text-xl font-semibold">What we do</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            We sell residential plots in societies around Faisalabad. Today we work
            with Shafi Villas; we add a society only after we have visited it and
            checked the paperwork.
          </p>
        </div>
        <div className="card p-6">
          <h2 className="font-display text-xl font-semibold">How we work</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            You see the plot first. We show the price and the documents before any
            payment. We help with the transfer.
          </p>
        </div>
        <div className="card p-6">
          <h2 className="font-display text-xl font-semibold">Where we are</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            {settings.address}. {settings.hours}.
          </p>
        </div>
      </section>

      <section className="mt-12">
        <p className="eyebrow">Meet the owner</p>
        <div className="card mt-3 grid gap-6 p-6 md:grid-cols-[220px_1fr] md:items-center md:p-8">
          {settings.ownerPhoto ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={settings.ownerPhoto}
              alt={settings.ownerName}
              className="aspect-[4/5] w-full max-w-[220px] rounded-[14px] object-cover"
            />
          ) : (
            <div className="grid aspect-[4/5] w-full max-w-[220px] place-items-center rounded-[14px] bg-brand-soft">
              <span className="font-display text-6xl font-semibold text-brand/30">A</span>
            </div>
          )}
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight">
              {settings.ownerName}
            </h2>
            <p className="mt-1 text-sm text-ink-muted">{settings.ownerTitle}</p>
            <p className="mt-4 max-w-xl font-display text-xl leading-snug text-ink">
              “{settings.ownerQuote}”
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={whatsappHrefFor(
                  settings.whatsapp,
                  `Assalam o Alaikum, I would like to speak with ${settings.ownerName}.`,
                )}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp
              </a>
              <a href={telHref(settings.phone)} className="btn-ghost">
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call {settings.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-12">
        <p className="eyebrow">How we check a plot</p>
        <div className="mt-3 grid gap-5 sm:grid-cols-3">
          {checks.map((check, index) => (
            <div key={check.title} className="card p-6">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-soft font-display text-lg font-semibold text-brand">
                {index + 1}
              </span>
              <h3 className="mt-4 text-base font-semibold">{check.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {check.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <p className="eyebrow">Why people trust us</p>
        <ul className="mt-3 grid gap-3 sm:grid-cols-3">
          {[
            "The price is shown before you call.",
            "The papers are checked before you pay.",
            "One named person handles the file.",
          ].map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 rounded-[10px] border border-line bg-card p-4 text-sm text-ink-muted"
            >
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <div className="card flex flex-col items-start justify-between gap-5 bg-brand-soft p-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-2xl font-semibold">Talk to us on WhatsApp</h2>
            <p className="mt-1 text-sm text-ink-muted">
              Ask about a plot, the papers, or the transfer process.
            </p>
          </div>
          <a
            href={whatsappHrefFor(settings.whatsapp)}
            target="_blank"
            rel="noreferrer"
            className="btn-primary shrink-0"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Open WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
}
