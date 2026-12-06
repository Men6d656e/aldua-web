import Link from "next/link";
import { desc, eq, isNull } from "drizzle-orm";
import { Eye, Plus } from "lucide-react";
import { db } from "@/lib/db";
import { properties, societies } from "@/lib/db/schema";
import { formatPkrLac } from "@/lib/format";
import { Button } from "@/components/ui/button";
import PageHeader from "@/components/admin/PageHeader";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export const dynamic = "force-dynamic";

export default async function AdminPropertiesPage() {
  const rows = await db
    .select({
      id: properties.id,
      title: properties.title,
      slug: properties.slug,
      marla: properties.marla,
      price: properties.price,
      updatedAt: properties.updatedAt,
      societyName: societies.name,
    })
    .from(properties)
    .leftJoin(societies, eq(properties.societyId, societies.id))
    .where(isNull(properties.deletedAt))
    .orderBy(desc(properties.updatedAt));

  return (
    <div>
      <PageHeader
        title="Plots"
        description="Everything you have added. Saving a plot publishes it on the website."
      >
        <Button render={<Link href="/admin/properties/new" />}>
          <Plus className="h-4 w-4" aria-hidden="true" />
          New plot
        </Button>
      </PageHeader>

      {rows.length ? (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Plot</TableHead>
                  <TableHead>Society</TableHead>
                  <TableHead>Size</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Updated</TableHead>
                  <TableHead className="w-24 text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((plot) => (
                  <TableRow key={plot.id}>
                    <TableCell>
                      <p className="font-medium text-ink">{plot.title}</p>
                      <p className="mt-0.5 text-xs text-ink-muted">
                        /properties/{plot.slug}
                      </p>
                    </TableCell>
                    <TableCell className="text-ink-muted">
                      {plot.societyName ?? "—"}
                    </TableCell>
                    <TableCell className="tabular-nums">{plot.marla} marla</TableCell>
                    <TableCell className="tabular-nums">
                      {formatPkrLac(plot.price)}
                    </TableCell>
                    <TableCell className="whitespace-nowrap text-xs text-ink-muted">
                      {new Intl.DateTimeFormat("en-PK", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      }).format(plot.updatedAt)}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="outline"
                        size="sm"
                        render={<Link href={`/admin/properties/${plot.id}`} />}
                      >
                        Edit
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      ) : (
        <div className="card flex flex-col items-center px-6 py-14 text-center">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-brand-soft text-brand">
            <Eye className="h-5 w-5" aria-hidden="true" />
          </span>
          <p className="mt-4 font-display text-xl font-semibold">No plots yet</p>
          <p className="mt-1 max-w-sm text-sm text-ink-muted">
            Add the first plot and it will appear on the public properties page
            straight away.
          </p>
          <Button className="mt-5" render={<Link href="/admin/properties/new" />}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            Add the first plot
          </Button>
        </div>
      )}
    </div>
  );
}
