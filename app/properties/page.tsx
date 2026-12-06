import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { getActiveSocieties, getPublishedProperties, getSiteSettings } from "@/lib/db/queries";
import { whatsappHrefFor } from "@/lib/site";
import PropertyCard from "@/components/PropertyCard";
import FilterBar from "@/components/FilterBar";

export const dynamic = "force-dynamic";

const PAGE_SIZE = 9;

function first(value: string | string[] | undefined) {
  return typeof value === "string" && value ? value : undefined;
}

export default async function PropertiesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const society = first(sp.society);
  const size = first(sp.size);
  const view = sp.view === "list" ? "list" : "grid";
  const requestedPage = Math.max(1, Number(first(sp.page) ?? "1") || 1);

  const [allProperties, societies, settings] = await Promise.all([
    getPublishedProperties(),
    getActiveSocieties(),
    getSiteSettings(),
  ]);

  const sizes = Array.from(
    new Set(allProperties.map((property) => Number(property.marla))),
  ).sort((a, b) => a - b);

  let filtered = allProperties;

  if (society) {
    filtered = filtered.filter((property) => property.society?.slug === society);
  }
  if (size) {
    filtered = filtered.filter(
      (property) => Number(property.marla) === Number(size),
    );
  }

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const page = Math.min(requestedPage, totalPages);
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const latestUpdate =
    allProperties
      .map((property) => property.updatedAt)
      .sort((a, b) => b.getTime() - a.getTime())[0] ?? new Date();
  const updatedLabel = new Intl.DateTimeFormat("en-PK", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(latestUpdate);

  const pageHref = (target: number) => {
    const params = new URLSearchParams();
    if (society) params.set("society", society);
    if (size) params.set("size", size);
    if (view === "list") params.set("view", "list");
    if (target > 1) params.set("page", String(target));
    const query = params.toString();
    return query ? `/properties?${query}` : "/properties";
  };

  return (
    <div className="container-page py-10 md:py-14">
      <div className="mb-7 max-w-2xl">
        <p className="eyebrow">Inventory</p>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Available plots in Faisalabad
        </h1>
        <p className="mt-2 text-sm text-ink-muted">
          {total} {total === 1 ? "plot" : "plots"} · updated {updatedLabel}
        </p>
      </div>

      <FilterBar
        societies={societies.map((item) => ({ value: item.slug, label: item.name }))}
        sizes={sizes.map((value) => ({
          value: String(value),
          label: `${value} marla`,
        }))}
        current={{ society, size, view }}
        total={total}
      />

      {pageItems.length ? (
        <div
          className={
            view === "list"
              ? "mt-6 grid gap-4"
              : "mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          }
        >
          {pageItems.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              variant={view}
              whatsapp={settings.whatsapp}
            />
          ))}
        </div>
      ) : (
        <div className="card mt-6 p-8 text-center">
          <p className="font-display text-xl font-semibold">
            No plots match these filters.
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-muted">
            Try another society or plot size. If you tell us what you need, we
            will check upcoming plots for you.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Link href="/properties" className="btn-ghost">
              Clear filters
            </Link>
            <a
              href={whatsappHrefFor(
                settings.whatsapp,
                "Assalam o Alaikum, I could not find the plot I need on the website. Can you check what is available?",
              )}
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp us about this size
            </a>
          </div>
        </div>
      )}

      {totalPages > 1 ? (
        <nav
          className="mt-8 flex items-center justify-center gap-2"
          aria-label="Pagination"
        >
          {page > 1 ? (
            <Link
              href={pageHref(page - 1)}
              className="btn-ghost !min-h-10 !px-4 !py-2 text-xs"
            >
              Previous
            </Link>
          ) : null}
          <span className="px-2 text-sm text-ink-muted">
            Page {page} of {totalPages}
          </span>
          {page < totalPages ? (
            <Link
              href={pageHref(page + 1)}
              className="btn-ghost !min-h-10 !px-4 !py-2 text-xs"
            >
              Next
            </Link>
          ) : null}
        </nav>
      ) : null}

      <div className="mt-10 border-t border-line pt-6">
        <p className="text-sm text-ink-muted">
          Every plot is visited and document-checked before it is listed.
        </p>
        <div className="mt-4 flex flex-col items-start justify-between gap-4 rounded-[14px] bg-brand-soft p-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-xl font-semibold">
              Can&apos;t find the size you need?
            </p>
            <p className="mt-1 text-sm text-ink-muted">
              Message us — we will tell you what is coming.
            </p>
          </div>
          <a
            href={whatsappHrefFor(
              settings.whatsapp,
              "Assalam o Alaikum, please tell me what plots are coming next.",
            )}
            target="_blank"
            rel="noreferrer"
            className="btn-primary shrink-0"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Ask on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
