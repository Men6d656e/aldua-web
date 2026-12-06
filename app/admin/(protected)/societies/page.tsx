import Link from "next/link";
import { and, asc, eq, isNull, sql } from "drizzle-orm";
import { Building2, Plus } from "lucide-react";
import { db } from "@/lib/db";
import { properties, societies } from "@/lib/db/schema";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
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

export default async function SocietiesPage() {
  const rows = await db
    .select({
      id: societies.id,
      name: societies.name,
      slug: societies.slug,
      city: societies.city,
      isActive: societies.isActive,
      plots: sql<number>`count(${properties.id})`,
    })
    .from(societies)
    .leftJoin(
      properties,
      and(
        eq(properties.societyId, societies.id),
        isNull(properties.deletedAt),
      ),
    )
    .groupBy(societies.id)
    .orderBy(asc(societies.name));

  return (
    <div>
      <PageHeader
        title="Societies"
        description="The areas you sell in. Active societies appear in the public filters."
      >
        <Button render={<Link href="/admin/societies/new" />}>
          <Plus className="h-4 w-4" aria-hidden="true" />
          New society
        </Button>
      </PageHeader>

      {rows.length ? (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Society</TableHead>
                  <TableHead>City</TableHead>
                  <TableHead>Plots</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="w-24 text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((society) => (
                  <TableRow key={society.id}>
                    <TableCell>
                      <p className="font-medium text-ink">{society.name}</p>
                      <p className="mt-0.5 text-xs text-ink-muted">
                        /properties?society={society.slug}
                      </p>
                    </TableCell>
                    <TableCell className="text-ink-muted">
                      {society.city}
                    </TableCell>
                    <TableCell className="tabular-nums">
                      {Number(society.plots)}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={
                          society.isActive
                            ? "bg-brand-soft text-brand"
                            : "bg-[#f1f0ed] text-sold"
                        }
                      >
                        {society.isActive ? "Active" : "Hidden"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="outline"
                        size="sm"
                        render={<Link href={`/admin/societies/${society.id}`} />}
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
            <Building2 className="h-5 w-5" aria-hidden="true" />
          </span>
          <p className="mt-4 font-display text-xl font-semibold">
            No societies yet
          </p>
          <p className="mt-1 max-w-sm text-sm text-ink-muted">
            Add the first society so plots can be grouped and filtered by area.
          </p>
          <Button className="mt-5" render={<Link href="/admin/societies/new" />}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            Add the first society
          </Button>
        </div>
      )}
    </div>
  );
}
