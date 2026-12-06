import { ArrowUpRight, Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { getSiteSettings } from "@/lib/db/queries";
import { whatsappHrefFor, mapHrefFor, telHref } from "@/lib/site";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const dynamic = "force-dynamic";

const faqs = [
  {
    question: "Do you charge a fee?",
    answer:
      "No fee to enquire. A standard commission applies only on a successful deal.",
  },
  {
    question: "Can I visit before paying?",
    answer: "Yes. The site visit is free and there is no obligation.",
  },
  {
    question: "Do you help with the transfer?",
    answer: "Yes. We guide the token, dues, utilities, and registry work.",
  },
  {
    question: "Are the papers checked?",
    answer:
      "Every plot is visited and its ownership papers are checked before it is listed.",
  },
];

export default async function ContactPage() {
  const settings = await getSiteSettings();

  return (
    <div className="container-page py-10 md:py-14">
      <div className="max-w-2xl">
        <p className="eyebrow">Contact ALDUA</p>
        <h1 className="mt-2 font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
          The fastest way to reach us is WhatsApp.
        </h1>
        <p className="mt-4 text-[16px] leading-[1.7] text-ink-muted">
          Send the plot size, the area, or the listing you are looking at. We
          reply during working hours.
        </p>
      </div>

      <section className="card mt-8 border-brand/20 bg-brand-soft p-6 md:p-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="flex items-start gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand text-white">
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-display text-2xl font-semibold">
                Message us on WhatsApp
              </h2>
              <p className="mt-1 text-sm text-ink-muted">
                Usually answered within working hours.
              </p>
            </div>
          </div>
          <a
            href={whatsappHrefFor(settings.whatsapp)}
            target="_blank"
            rel="noreferrer"
            className="btn-primary shrink-0"
          >
            Open WhatsApp
          </a>
        </div>
      </section>

      <section className="mt-6 grid gap-5 md:grid-cols-3">
        <div className="card p-6">
          <Phone className="h-5 w-5 text-brand" aria-hidden="true" />
          <h2 className="mt-3 text-base font-semibold">Call us</h2>
          <a
            href={telHref(settings.phone)}
            className="mt-1 block text-sm text-ink-muted transition-colors hover:text-brand"
          >
            {settings.phone}
          </a>
          <a
            href={`mailto:${settings.email}`}
            className="mt-1 block text-sm text-ink-muted transition-colors hover:text-brand"
          >
            {settings.email}
          </a>
        </div>

        <div className="card p-6">
          <MapPin className="h-5 w-5 text-brand" aria-hidden="true" />
          <h2 className="mt-3 text-base font-semibold">Visit the office</h2>
          <p className="mt-1 text-sm text-ink-muted">{settings.address}</p>
          <a
            href={mapHrefFor(settings.address, settings.mapUrl)}
            target="_blank"
            rel="noreferrer"
            className="link-outline mt-3 text-sm"
          >
            Open in Google Maps
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="card p-6">
          <Clock className="h-5 w-5 text-brand" aria-hidden="true" />
          <h2 className="mt-3 text-base font-semibold">Working hours</h2>
          <p className="mt-1 text-sm text-ink-muted">{settings.hours}</p>
        </div>
      </section>

      <section className="mx-auto mt-14 max-w-2xl">
        <div className="text-center">
          <p className="eyebrow">FAQ</p>
          <h2 className="mt-2 font-display text-2xl font-semibold sm:text-3xl">
            Questions people ask
          </h2>
          <p className="mt-2 text-sm text-ink-muted">
            The short answers. Ask on WhatsApp if yours is not here.
          </p>
        </div>

        <Accordion className="card mt-5 px-5" defaultValue={["faq-0"]}>
          {faqs.map((faq, index) => (
            <AccordionItem key={faq.question} value={`faq-${index}`}>
              <AccordionTrigger className="py-4 text-[15px] font-semibold hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="pb-4 text-sm leading-relaxed text-ink-muted">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </div>
  );
}
