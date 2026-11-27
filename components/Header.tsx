import Link from "next/link";
import { nav, site, whatsappHref } from "@/lib/site";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-sand/90 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2" aria-label={`${site.name} home`}>
          <span className="grid h-9 w-9 place-items-center rounded-full bg-ink font-display text-lg text-brass">
            A
          </span>
          <span className="leading-tight">
            <span className="block font-display text-base font-semibold tracking-tight">{site.name}</span>
            <span className="block text-[10px] uppercase tracking-[0.2em] text-ink/50">{site.city}</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Main">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ink/70 transition hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hidden text-sm font-semibold text-ink sm:block">
            {site.phone}
          </a>
          <a href={whatsappHref()} className="btn-accent !px-4 !py-2.5 text-xs sm:text-sm" target="_blank" rel="noreferrer">
            WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
}
