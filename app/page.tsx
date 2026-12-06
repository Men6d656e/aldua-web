import Link from "next/link";
import { getFeaturedProperties, getActiveSocieties, getActiveMetrics, getSiteSettings } from "@/lib/db/queries";
import { whatsappHref } from "@/lib/site";
import PropertyCard from "@/components/PropertyCard";

export default async function HomePage() {
  const [featured, societies, metrics, settings] = await Promise.all([
    getFeaturedProperties(6),
    getActiveSocieties(),
    getActiveMetrics(),
    getSiteSettings(),
  ]);

  return (
    <>
      <section className="border-b border-ink/10 bg-sand">
        <div className="container-page grid gap-10 py-16 md:grid-cols-[1.15fr_0.85fr] md:items-center md:py-24">
          <div>
            <p className="eyebrow">ALDUA Properties · {settings?.address?.split(",")[0] ?? "Faisalabad"}</p>
            <h1 className="mt-4 max-w-xl font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">
              {settings?.heroTitle ?? "Plots in Shafi Villas, from 3 to 10 marla."}
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-ink/70">
              {settings?.heroSubline ?? "See the plot, the price, and the papers before you decide."}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/properties" className="btn-primary">See available plots</Link>
              <a href={whatsappHref()} className="btn-ghost" target="_blank" rel="noreferrer">WhatsApp us</a>
            </div>
            <div className="mt-4 flex flex-wrap gap-4 text-sm text-ink/60">
              <span>✓ Free visit</span>
              <span>✓ Documents checked</span>
              <span>✓ Transfer support</span>
            </div>
          </div>
          <div className="card overflow-hidden">
            {settings?.heroImage ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={settings.heroImage} alt="Hero" className="aspect-[4/3] w-full object-cover" />
            ) : (
              <div className="aspect-[4/3] w-full bg-gradient-to-br from-ink to-brass/60" />
            )}
            <div className="p-4 text-sm text-ink/60">{societies[0]?.name ?? "Shafi Villas"} · Faisalabad</div>
          </div>
        </div>
      </section>

      {metrics.length ? (
        <section className="border-b border-ink/10 bg-white/50">
          <div className="container-page grid grid-cols-2 gap-6 py-10 md:grid-cols-4">
            {metrics.map((m) => (
              <div key={m.id} className="text-center">
                <p className="font-display text-3xl font-semibold">{m.value}{m.suffix ?? ""}</p>
                <p className="mt-1 text-xs uppercase tracking-wide text-ink/60">{m.label}</p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <section className="container-page py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Featured</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight">Available now ({featured.length})</h2>
          </div>
          <Link href="/properties" className="text-sm font-semibold text-clay underline underline-offset-4">View all plots →</Link>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => <PropertyCard key={p.id} property={p as any} />)}
        </div>
      </section>

      <section className="border-y border-ink/10 bg-white/50">
        <div className="container-page py-16">
          <p className="eyebrow">Current projects ({societies.length})</p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight">One society today. More coming.</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {societies.map((s) => (
              <div key={s.id} className="card overflow-hidden">
                {s.coverImage ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={s.coverImage} alt={s.name} className="aspect-[3/2] w-full object-cover" />
                ) : null}
                <div className="p-5">
                  <h3 className="font-display text-xl font-semibold">{s.name}</h3>
                  <p className="mt-1 text-sm text-ink/60">{s.city} · plots available</p>
                  <Link href={`/properties?society=${s.slug}`} className="mt-3 inline-block text-sm font-semibold text-clay underline">View plots in {s.name} →</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-16">
        <p className="eyebrow">How buying works</p>
        <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight">Three steps, no runaround</h2>
        <ol className="mt-8 grid gap-5 sm:grid-cols-3">
          {["Visit the plot", "Verify the papers", "Transfer with help"].map((t, i) => (
            <li key={t} className="card p-5">
              <span className="font-display text-2xl font-semibold text-brass">{i + 1}</span>
              <h3 className="mt-2 text-base font-semibold">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/65">{i === 0 ? "Free visit to the actual plot." : i === 1 ? "Documents checked before you decide." : "Guided transfer support."}</p>
            </li>
          ))}
        </ol>
      </section>

      {settings?.ownerName ? (
        <section className="container-page py-16">
          <div className="card grid gap-6 p-8 md:grid-cols-[auto_1fr] md:items-center">
            {settings.ownerPhoto ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={settings.ownerPhoto} alt={settings.ownerName} className="h-24 w-24 rounded-full object-cover" />
            ) : (
              <div className="h-24 w-24 rounded-full bg-muted" />
            )}
            <div>
              <p className="eyebrow">About the owner</p>
              <h2 className="mt-2 font-display text-2xl font-semibold">{settings.ownerName}</h2>
              <p className="text-sm text-ink/60">{settings.ownerTitle}</p>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink/70">“{settings.ownerQuote}”</p>
              <Link href="/about" className="mt-3 inline-block text-sm font-semibold text-clay underline">Meet ALDUA →</Link>
            </div>
          </div>
        </section>
      ) : null}

      <section className="container-page py-16">
        <div className="card grid gap-6 p-8 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="eyebrow">Still have a question?</p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight">Message us on WhatsApp</h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink/65">We reply during working hours.</p>
          </div>
          <a href={whatsappHref()} target="_blank" rel="noreferrer" className="btn-primary">Talk on WhatsApp</a>
        </div>
      </section>
    </>
  );
}