import Link from "next/link";
import { nav, site, whatsappHref, mapHref } from "@/lib/site";

export default function Footer() {
  const socials = [
    { label: "Facebook", href: site.socials.facebook },
    { label: "Instagram", href: site.socials.instagram },
    { label: "YouTube", href: site.socials.youtube },
  ].filter((item) => item.href);

  return (
    <footer className="mt-16 border-t border-line bg-card">
      <div className="container-page grid gap-10 py-14 md:grid-cols-[1.4fr_0.8fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-[10px] bg-brand font-display text-lg font-semibold text-white">
              A
            </span>
            <span className="font-display text-lg font-semibold tracking-tight">
              {site.name}
            </span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-muted">
            {site.tagline} See the plot, the price, and the papers before you
            decide.
          </p>
          <p className="mt-5 text-sm text-ink">{site.address}</p>
          <p className="mt-1 text-sm text-ink-muted">{site.hours}</p>
          <p className="mt-3 text-xs text-ink-muted">{site.registration}</p>
        </div>

        <div>
          <p className="eyebrow">Explore</p>
          <ul className="mt-4 grid gap-2.5 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-ink-muted transition-colors hover:text-brand"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow">Talk to us</p>
          <ul className="mt-4 grid gap-2.5 text-sm">
            <li>
              <a
                href={whatsappHref()}
                target="_blank"
                rel="noreferrer"
                className="text-ink-muted transition-colors hover:text-brand"
              >
                WhatsApp · {site.phone}
              </a>
            </li>
            <li>
              <a
                href={`tel:${site.phone.replace(/\s/g, "")}`}
                className="text-ink-muted transition-colors hover:text-brand"
              >
                Call {site.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${site.email}`}
                className="text-ink-muted transition-colors hover:text-brand"
              >
                {site.email}
              </a>
            </li>
            <li>
              <a
                href={mapHref()}
                target="_blank"
                rel="noreferrer"
                className="text-ink-muted transition-colors hover:text-brand"
              >
                Open in Google Maps
              </a>
            </li>
          </ul>

          {socials.length ? (
            <div className="mt-5 flex flex-wrap gap-3">
              {socials.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-semibold text-brand underline underline-offset-4"
                >
                  {item.label}
                </a>
              ))}
            </div>
          ) : null}
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p>
            Serving {site.city} and a {site.serviceRadiusKm} km radius.
          </p>
        </div>
      </div>
    </footer>
  );
}
