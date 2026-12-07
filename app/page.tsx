import Link from "next/link";
import { cn } from "cn";
import { ArrowRight, ArrowUpRight, Check, MapPin, MessageCircle } from "lucide-react";
import {
  getActiveMetrics,
  getActiveSocieties,
  getPublishedPlotCountsBySociety,
  getPublishedProperties,
  getSiteSettings,
} from "@/lib/db/queries";
import { whatsappHrefFor } from "@/lib/site";
import PropertyCard from "@/components/PropertyCard";
import Reveal from "@/components/Reveal";
import { buttonVariants } from "@/components/ui/button";

export const dynamic = "force-dynamic";

const steps = [
  {
    title: "Visit the plot",
    detail: "Free site visit. You stand on the actual land before any money moves.",
  },
  {
    title: "Verify the papers",
    detail: "Ownership, society approval, and no duplicate sale — checked before you decide.",
  },
  {
    title: "Transfer with help",
    detail: "One person guides the token, dues, utilities, and registry work.",
  },
];

export default async function HomePage() {
  const [published, societies, metrics, settings, plotCounts] = await Promise.all([
    getPublishedProperties(),
    getActiveSocieties(),
    getActiveMetrics(),
    getSiteSettings(),
    getPublishedPlotCountsBySociety(),
  ]);
  const featured = published.slice(0, 6);

  const city = societies[0]?.city ?? "Faisalabad";
  const metricItems = metrics.length
    ? metrics.map((metric) => ({
        id: metric.id,
        value: `${metric.value}${metric.suffix ?? ""}`,
        label: metric.label,
      }))
    : [
        { id: "society", value: societies.length ? String(societies.length) : "Shafi Villas", label: "society active" },
        { id: "sizes", value: "3–10", label: "marla plots" },
        { id: "visit", value: "Free", label: "site visit" },
        { id: "transfer", value: "Included", label: "transfer help" },
      ];

  return (
    <>
      {/* Hero — A6 §4, split type (D1) */}
      <section className="border-b border-line">
        <div className="container-page grid gap-10 py-14 md:grid-cols-[1.05fr_0.95fr] md:items-center md:py-20">
          <div>
            <p className="eyebrow">ALDUA Properties · {city}</p>
            <h1 className="mt-4 max-w-xl font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl">
              {settings?.heroTitle ?? "Plots in Shafi Villas, from 3 to 10 marla."}
            </h1>
            <p className="mt-5 max-w-lg text-[16px] leading-[1.7] text-ink-muted">
              {settings?.heroSubline ??
                "See the plot, the price, and the papers before you decide. We help with the visit and the transfer."}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/properties" className="btn-primary">
                See available plots
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={whatsappHrefFor(settings.whatsapp)}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp us
              </a>
            </div>

            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink-muted">
              {["Free visit", "Documents checked", "Transfer support"].map((item) => (
                <span key={item} className="inline-flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-brand" aria-hidden="true" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="card overflow-hidden">
            {settings?.heroImage ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={settings.heroImage}
                alt={`${societies[0]?.name ?? "ALDUA"} in ${city}`}
                className="aspect-[4/3] w-full object-cover"
              />
            ) : (
              <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 bg-brand-soft">
                <span className="font-display text-6xl font-semibold text-brand/30">A</span>
                <span className="text-sm font-medium text-brand/70">
                  {societies[0]?.name ?? "ALDUA Properties"}
                </span>
              </div>
            )}
            <div className="flex items-center gap-1.5 border-t border-line p-4 text-sm text-ink-muted">
              <MapPin className="h-4 w-4 text-brand" aria-hidden="true" />
              {societies[0]?.name ?? "Shafi Villas"} · {city}
            </div>
          </div>
        </div>
      </section>

      {/* Metrics — A6 §5, max 4 (D5) */}
      <section className="border-b border-line bg-card">
        <div className="container-page grid grid-cols-2 gap-6 py-10 md:grid-cols-4">
          {metricItems.map((metric) => (
            <div key={metric.id} className="text-center">
              <p className="font-display text-3xl font-semibold tracking-tight">
                {metric.value}
              </p>
              <p className="mt-1 text-xs uppercase tracking-wide text-ink-muted">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured plots — A6 §3, 6 cards (D3) */}
      <section className="container-page section">
        <Reveal>
          <div>
            <p className="eyebrow">Latest</p>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-4">
              <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                Available now ({featured.length})
              </h2>
              <Link
                href="/properties"
                className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
              >
                View all plots
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Reveal>

        {featured.length ? (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((property) => (
              <Reveal key={property.id}>
                <PropertyCard
                  property={property}
                  whatsapp={settings.whatsapp}
                />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="mt-8 card flex flex-col items-start gap-3 p-8">
            <p className="font-display text-xl font-semibold">
              New plots are being added.
            </p>
            <p className="max-w-xl text-sm leading-relaxed text-ink-muted">
              Nothing is featured right now. Tell us the size and budget you need
              and we will send matching plots on WhatsApp.
            </p>
            <a
              href={whatsappHrefFor(
                settings.whatsapp,
                "Assalam o Alaikum, please tell me the plots available right now.",
              )}
              target="_blank"
              rel="noreferrer"
              className="btn-primary mt-1"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Ask on WhatsApp
            </a>
          </div>
        )}
      </section>

      {/* Current projects — society count derived (D4) */}
      <section className="border-y border-line bg-card section">
        <div className="container-page">
          <Reveal>
            <p className="eyebrow">Current projects ({societies.length})</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              {societies.length === 1
                ? "One society today. More coming."
                : "Societies we can show you."}
            </h2>
          </Reveal>

          {societies.length ? (
            <div
              className={
                societies.length === 1
                  ? "mt-8"
                  : "mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3"
              }
            >
              {societies.map((society) => (
                <Reveal key={society.id}>
                  <div
                    className={
                      societies.length === 1
                        ? "card card-hover overflow-hidden md:flex"
                        : "card card-hover overflow-hidden"
                    }
                  >
                    {society.coverImage ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={society.coverImage}
                        alt={society.name}
                        className={
                          societies.length === 1
                            ? "aspect-[3/2] w-full object-cover md:w-1/2"
                            : "aspect-[3/2] w-full object-cover"
                        }
                      />
                    ) : (
                      <div
                        className={
                          societies.length === 1
                            ? "flex aspect-[3/2] w-full items-center justify-center bg-brand-soft md:w-1/2"
                            : "flex aspect-[3/2] w-full items-center justify-center bg-brand-soft"
                        }
                      >
                        <span className="font-display text-4xl font-semibold text-brand/30">
                          A
                        </span>
                      </div>
                    )}
                    <div className="p-6">
                      <h3 className="font-display text-xl font-semibold">
                        {society.name}
                      </h3>
                      <p className="mt-1 text-sm text-ink-muted">
                        {society.city} · {plotCounts.get(society.id) ?? 0} plots available
                      </p>
                      <Link
                        href={`/properties?society=${society.slug}`}
                        className="link-brand mt-4 inline-block text-sm"
                      >
                        View plots in {society.name} →
                      </Link>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          ) : (
            <p className="mt-6 text-sm text-ink-muted">
              Societies are added in the admin panel and appear here automatically.
            </p>
          )}
        </div>
      </section>

      {/* How buying works */}
      <section className="container-page section">
        <Reveal>
          <p className="eyebrow">How buying works</p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Three steps, no runaround
          </h2>
        </Reveal>
        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          {steps.map((step, index) => (
            <Reveal key={step.title} delay={index * 0.07}>
              <div className="card h-full p-6">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-soft font-display text-lg font-semibold text-brand">
                  {index + 1}
                </span>
                <h3 className="mt-4 text-base font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {step.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Owner teaser — A6 §10.2 */}
      {settings?.ownerName ? (
        <section className="border-y border-line bg-card section">
          <div className="container-page">
            <Reveal>
              <div className="card grid gap-6 p-6 md:grid-cols-[auto_1fr] md:items-center md:p-8">
                {settings.ownerPhoto ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={settings.ownerPhoto}
                    alt={settings.ownerName}
                    className="h-24 w-24 rounded-full object-cover"
                  />
                ) : (
                  <div className="grid h-24 w-24 place-items-center rounded-full bg-brand-soft font-display text-3xl font-semibold text-brand">
                    A
                  </div>
                )}
                <div>
                  <p className="eyebrow">About the owner</p>
                  <h2 className="mt-2 font-display text-2xl font-semibold">
                    {settings.ownerName}
                  </h2>
                  <p className="text-sm text-ink-muted">{settings.ownerTitle}</p>
                  <p className="mt-3 max-w-xl text-[15px] leading-[1.7] text-ink-muted">
                    “{settings.ownerQuote}”
                  </p>
                  <Link href="/about" className="link-brand mt-4 inline-block text-sm">
                    Meet ALDUA →
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      ) : null}

      {/* Final WhatsApp CTA */}
      <section className="container-page section">
        <Reveal>
          <div className="card flex flex-col items-start justify-between gap-6 border-brand/20 bg-brand-soft p-6 md:flex-row md:items-center md:p-8">
            <div>
              <p className="eyebrow">Still have a question?</p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                Message us on WhatsApp
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-muted">
                We reply during working hours. Tell us the size and budget, and we
                will send the plots that fit.
              </p>
            </div>
            <a
              href={whatsappHrefFor(settings.whatsapp)}
              target="_blank"
              rel="noreferrer"
              className="btn-primary shrink-0"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Talk on WhatsApp
            </a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
