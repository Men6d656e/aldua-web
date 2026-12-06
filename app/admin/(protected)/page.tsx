import Link from "next/link";
import { desc, eq, isNull, sql } from "drizzle-orm";
import {
  ArrowRight,
  Building2,
  ImageIcon,
  LandPlot,
  Plus,
  Settings,
  Sparkles,
} from "lucide-react";
import { db } from "@/lib/db";
import { properties, propertyImages, societies } from "@/lib/db/schema";
import { formatPkrLac } from "@/lib/format";
import { Button } from "@/components/ui/button";
import PageHeader from "@/components/admin/PageHeader";

export default async function AdminDashboardPage() {
  const [propCount, photoCount, socCount, recent] = await Promise.all([
    db
      .select({ c: sql<number>`count(*)` })
      .from(properties)
      .where(isNull(properties.deletedAt)),
    db.select({ c: sql<number>`count(*)` }).from(propertyImages),
    db.select({ c: sql<number>`count(*)` }).from(societies),
    db
      .select({
        id: properties.id,
        title: properties.title,
        slug: properties.slug,
        price: properties.price,
        marla: properties.marla,
        societyName: societies.name,
      })
      .from(properties)
      .leftJoin(societies, eq(properties.societyId, societies.id))
      .where(isNull(properties.deletedAt))
      .orderBy(desc(properties.createdAt))
      .limit(5),
  ]);

  const stats = [
    {
      label: "All plots",
      value: Number(propCount[0]?.c ?? 0),
      hint: "Everything in the inventory",
      icon: LandPlot,
    },
    {
      label: "Societies",
      value: Number(socCount[0]?.c ?? 0),
      hint: "Areas you sell in",
      icon: Building2,
    },
    {
      label: "Photos",
      value: Number(photoCount[0]?.c ?? 0),
      hint: "Images across all plots",
      icon: ImageIcon,
    },
  ];

  return (
    <div className="space-y-7">
      <PageHeader
        title="Dashboard"
        description="A quick read on the inventory and what needs attention."
      >
        <Button render={<Link href="/admin/properties/new" />}>
          <Plus className="h-4 w-4" aria-hidden="true" />
          New plot
        </Button>
      </PageHeader>

      <section
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        aria-label="Inventory summary"
      >
        {stats.map(({ label, value, hint, icon: Icon }) => (
          <div key={label} className="card p-5">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-medium text-ink-muted">{label}</p>
              <span className="grid h-9 w-9 place-items-center rounded-[9px] bg-brand-soft text-brand">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
            <p className="mt-3 font-display text-4xl font-semibold tabular-nums tracking-tight">
              {value}
            </p>
            <p className="mt-1 text-xs text-ink-muted">{hint}</p>
          </div>
        ))}
      </section>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <section className="card overflow-hidden">
          <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4">
            <div>
              <h2 className="text-base font-semibold">Recent plots</h2>
              <p className="text-xs text-ink-muted">The last five records you touched.</p>
            </div>
            <Button variant="outline" size="sm" render={<Link href="/admin/properties" />}>
              View all
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Button>
          </div>

          {recent.length ? (
            <ul className="divide-y divide-line">
              {recent.map((plot) => (
                <li key={plot.id}>
                  <Link
                    href={`/admin/properties/${plot.id}`}
                    className="flex items-center justify-between gap-4 px-5 py-3.5 transition-colors hover:bg-muted/60"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">{plot.title}</p>
                      <p className="mt-0.5 truncate text-xs text-ink-muted">
                        {plot.societyName ?? "No society"} · {plot.marla} marla
                      </p>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="text-sm font-semibold">
                        {formatPkrLac(plot.price)}
                      </p>
                      <p className="text-[11px] text-ink-muted">
                        {plot.marla} marla
                      </p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className="flex flex-col items-center gap-3 px-6 py-12 text-center">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-brand-soft text-brand">
                <Sparkles className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="font-display text-lg font-semibold">
                No plots yet
              </p>
              <p className="max-w-sm text-sm text-ink-muted">
                Add the first plot and it will show up on the public site
                immediately.
              </p>
              <Button render={<Link href="/admin/properties/new" />}>
                <Plus className="h-4 w-4" aria-hidden="true" />
                Add the first plot
              </Button>
            </div>
          )}
        </section>

        <section className="card p-5">
          <h2 className="text-base font-semibold">Quick actions</h2>
          <p className="mt-0.5 text-xs text-ink-muted">
            The screens you use most often.
          </p>
          <div className="mt-4 grid gap-2">
            <Button
              variant="outline"
              className="justify-start"
              render={<Link href="/admin/properties/new" />}
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add a plot
            </Button>
            <Button
              variant="outline"
              className="justify-start"
              render={<Link href="/admin/societies/new" />}
            >
              <Building2 className="h-4 w-4" aria-hidden="true" />
              Add a society
            </Button>
            <Button
              variant="outline"
              className="justify-start"
              render={<Link href="/admin/homepage" />}
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              Edit homepage metrics
            </Button>
            <Button
              variant="outline"
              className="justify-start"
              render={<Link href="/admin/settings" />}
            >
              <Settings className="h-4 w-4" aria-hidden="true" />
              Contact and owner details
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}
