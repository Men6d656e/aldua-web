import Link from "next/link";
import { nav, site, whatsappHref } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-ink/10 bg-ink text-sand/80">
      <div className="container-page grid gap-10 py-12 md:grid-cols-3">
        <div>
          <p className="font-display text-xl font-semibold text-sand">{site.name}</p>
          <p className="mt-2 max-w-xs text-sm leading-relaxed">{site.tagline}</p>
          <p className="mt-4 text-sm">{site.address}</p>
          <p className="mt-1 text-sm">{site.hours}</p>
          <p className="mt-1 text-xs text-sand/50">{site.registration}</p>
        </div>

        <div>
          <p className="eyebrow">Explore</p>
          <ul className="mt-3 grid gap-2 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition hover:text-brass">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow">Talk to us</p>
          <ul className="mt-3 grid gap-2 text-sm">
            <li>
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="transition hover:text-brass">
                {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="transition hover:text-brass">
                {site.email}
              </a>
            </li>
            <li>
              <a href={whatsappHref()} target="_blank" rel="noreferrer" className="transition hover:text-brass">
                WhatsApp us
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-sand/10">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-sand/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>Serving {site.city} and a {site.serviceRadiusKm} km radius.</p>
        </div>
      </div>
    </footer>
  );
}
