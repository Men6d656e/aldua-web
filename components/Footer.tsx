import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { nav, site, mapHrefFor, telHref, whatsappHrefFor } from "@/lib/site";
import type { PublicSettings } from "@/lib/site-settings";
import {
  FacebookIcon,
  InstagramIcon,
  YoutubeIcon,
} from "@/components/SocialIcons";
import Logo from "@/components/Logo";

export default function Footer({ settings }: { settings: PublicSettings }) {
  const socials = [
    { label: "Facebook", href: settings.facebook, Icon: FacebookIcon },
    { label: "Instagram", href: settings.instagram, Icon: InstagramIcon },
    { label: "YouTube", href: settings.youtube, Icon: YoutubeIcon },
  ].filter((item) => item.href);

  const callHref = telHref(settings.phone);
  const whatsapp = whatsappHrefFor(settings.whatsapp);

  return (
    <footer className="mt-20 border-t border-line bg-card">
      <div className="container-page grid gap-10 py-14 md:grid-cols-[1.4fr_0.8fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-muted">
            {site.tagline} See the plot, the price, and the papers before you
            decide.
          </p>
          <p className="mt-5 text-sm text-ink">{settings.address}</p>
          <p className="mt-1 text-sm text-ink-muted">{settings.hours}</p>
          <p className="mt-3 text-xs text-ink-muted">{site.registration}</p>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <a
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="icon-button"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href={callHref} aria-label="Call" className="icon-button">
              <Phone className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${settings.email}`}
              aria-label="Email"
              className="icon-button"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={mapHrefFor(settings.address, settings.mapUrl)}
              target="_blank"
              rel="noreferrer"
              aria-label="Open map"
              className="icon-button"
            >
              <MapPin className="h-4 w-4" aria-hidden="true" />
            </a>
            {socials.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="icon-button"
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="eyebrow">Explore</p>
          <ul className="mt-4 grid gap-2.5 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="footer-link">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/sitemap.xml" className="footer-link">
                Sitemap
              </Link>
            </li>
            <li>
              <a
                href="/llms.txt"
                target="_blank"
                rel="noreferrer"
                className="footer-link"
              >
                llms.txt
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="eyebrow">Talk to us</p>
          <ul className="mt-4 grid gap-2.5 text-sm">
            <li>
              <a
                href={whatsapp}
                target="_blank"
                rel="noreferrer"
                className="footer-link"
              >
                WhatsApp · {settings.phone}
              </a>
            </li>
            <li>
              <a href={callHref} className="footer-link">
                Call {settings.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${settings.email}`} className="footer-link">
                {settings.email}
              </a>
            </li>
            <li>
              <a
                href={mapHrefFor(settings.address, settings.mapUrl)}
                target="_blank"
                rel="noreferrer"
                className="footer-link"
              >
                Open in Google Maps
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-page flex flex-col gap-3 py-5 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <span>
              Serving {site.city} and a {site.serviceRadiusKm} km radius.
            </span>
            <Link href="/sitemap.xml" className="footer-link text-xs">
              Sitemap
            </Link>
            <a
              href="/llms.txt"
              target="_blank"
              rel="noreferrer"
              className="footer-link text-xs"
            >
              llms.txt
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
