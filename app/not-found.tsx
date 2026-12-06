import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { whatsappHrefFor } from "@/lib/site";
import { getPublicSettings } from "@/lib/site-settings";

export default async function NotFound() {
  const settings = await getPublicSettings();

  return (
    <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight">
        That page is not here.
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-muted">
        The property may have been sold or the link may be old. Start from the live
        inventory or tell us what you need.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href="/properties" className="btn-primary">
          View properties
        </Link>
        <a
          href={whatsappHrefFor(
            settings.whatsapp,
            "Assalam o Alaikum, the link I opened is not working. Can you help?",
          )}
          target="_blank"
          rel="noreferrer"
          className="btn-ghost"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          WhatsApp us
        </a>
      </div>
    </div>
  );
}
