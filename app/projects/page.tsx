import type { Metadata } from "next";
import { whatsappHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "New projects in Faisalabad",
  description:
    "Booking-open projects, price ranges, completion dates and payment plans in Faisalabad, with one local team handling your enquiry.",
};

const projects = [
  {
    name: "Canal Valley",
    location: "Lower Canal Road, Faisalabad",
    developer: "Add developer name",
    priceRange: "PKR 45 Lac – 2.4 Crore",
    completion: "Add completion quarter",
    units: "Add unit count",
    status: "Booking open",
    note: "Residential plots and homes in a gated society. Replace this sample with a live project from the inventory.",
  },
  {
    name: "Dawood Commercial",
    location: "Faisalabad",
    developer: "Add developer name",
    priceRange: "PKR 80 Lac – 3.5 Crore",
    completion: "Add completion quarter",
    units: "Add unit count",
    status: "Booking open",
    note: "Shops and investment units. Replace with a live project and verified payment plan.",
  },
  {
    name: "My Housing Society",
    location: "Jaranwala Road, Faisalabad",
    developer: "Add developer name",
    priceRange: "PKR 35 Lac – 1.8 Crore",
    completion: "Add completion quarter",
    units: "Add unit count",
    status: "Booking open",
    note: "Apartments and townhouses with community amenities. Replace with verified inventory.",
  },
];

export default function ProjectsPage() {
  return (
    <div className="container-page py-12">
      <p className="eyebrow">Projects</p>
      <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight">Booking-open projects</h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink/65">
        Price range, completion and payment plan visible before you call. Every project on this page
        is one we can walk you through locally.
      </p>

      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <article key={project.name} className="card overflow-hidden">
            <div className="flex h-40 items-end bg-gradient-to-br from-ink via-ink-soft to-clay/60 p-4">
              <span className="rounded-full bg-sand/90 px-2.5 py-1 text-[11px] font-semibold text-ink">
                {project.status}
              </span>
            </div>
            <div className="space-y-3 p-5">
              <div>
                <h2 className="font-display text-xl font-semibold">{project.name}</h2>
                <p className="text-sm text-ink/60">{project.location}</p>
              </div>
              <p className="text-lg font-semibold">{project.priceRange}</p>
              <dl className="grid grid-cols-2 gap-2 text-xs text-ink/60">
                <div>
                  <dt className="uppercase tracking-wide text-ink/40">Developer</dt>
                  <dd>{project.developer}</dd>
                </div>
                <div>
                  <dt className="uppercase tracking-wide text-ink/40">Completion</dt>
                  <dd>{project.completion}</dd>
                </div>
                <div>
                  <dt className="uppercase tracking-wide text-ink/40">Units</dt>
                  <dd>{project.units}</dd>
                </div>
              </dl>
              <p className="text-xs leading-relaxed text-ink/50">{project.note}</p>
              <a
                href={whatsappHref(`Assalam o Alaikum, I would like the payment plan for ${project.name}.`)}
                className="btn-primary w-full !py-2.5 text-xs"
                target="_blank"
                rel="noreferrer"
              >
                Request a call
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
