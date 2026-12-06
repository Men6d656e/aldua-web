import Link from "next/link";
import { db } from "@/lib/db";
import { properties, societies } from "@/lib/db/schema";
import { isNull } from "drizzle-orm";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export default async function AdminPropertiesPage() {
  const rows = await db.select().from(properties).where(isNull(properties.deletedAt)).orderBy(properties.createdAt);
  const socs = await db.select().from(societies);
  const socMap = new Map(socs.map((s) => [s.id, s.name]));

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Properties</h1>
        <Link href="/admin/properties/new" className="btn-primary inline-flex">New property</Link>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Title</TableHead>
            <TableHead>Society</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Published</TableHead>
            <TableHead>Featured</TableHead>
            <TableHead />
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((p) => (
            <TableRow key={p.id}>
              <TableCell>{p.title}</TableCell>
              <TableCell>{p.societyId ? socMap.get(p.societyId) : "—"}</TableCell>
              <TableCell><Badge>{p.status}</Badge></TableCell>
              <TableCell>{p.isPublished ? "Yes" : "No"}</TableCell>
              <TableCell>{p.isFeatured ? `#${p.featuredOrder}` : "—"}</TableCell>
              <TableCell>
                <Link href={`/admin/properties/${p.id}`} className="text-sm underline">Edit</Link>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}