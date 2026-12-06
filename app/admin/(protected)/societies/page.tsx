import Link from "next/link";
import { db } from "@/lib/db";
import { societies } from "@/lib/db/schema";
import { asc } from "drizzle-orm";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default async function SocietiesPage() {
  const rows = await db.select().from(societies).orderBy(asc(societies.sortOrder));
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Societies</h1>
        <Link href="/admin/societies/new" className="btn-primary inline-flex">New society</Link>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Slug</TableHead>
            <TableHead>Active</TableHead>
            <TableHead />
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((s) => (
            <TableRow key={s.id}>
              <TableCell>{s.name}</TableCell>
              <TableCell>{s.slug}</TableCell>
              <TableCell>{s.isActive ? "Yes" : "No"}</TableCell>
              <TableCell><Link href={`/admin/societies/${s.id}`} className="text-sm underline">Edit</Link></TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}