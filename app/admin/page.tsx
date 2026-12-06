import { db } from "@/lib/db";
import { properties, societies } from "@/lib/db/schema";
import { isNull, eq, sql } from "drizzle-orm";
import Link from "next/link";

export default async function AdminDashboardPage() {
  const propCount = await db.select({ c: sql<number>`count(*)` }).from(properties).where(isNull(properties.deletedAt));
  const pubCount = await db.select({ c: sql<number>`count(*)` }).from(properties).where(eq(properties.isPublished, true));
  const socCount = await db.select({ c: sql<number>`count(*)` }).from(societies);
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-lg border p-4"><p className="text-sm text-muted-foreground">Properties</p><p className="text-3xl font-bold">{propCount[0].c}</p></div>
        <div className="rounded-lg border p-4"><p className="text-sm text-muted-foreground">Published</p><p className="text-3xl font-bold">{pubCount[0].c}</p></div>
        <div className="rounded-lg border p-4"><p className="text-sm text-muted-foreground">Societies</p><p className="text-3xl font-bold">{socCount[0].c}</p></div>
      </div>
      <div className="flex gap-3">
        <Link href="/admin/properties/new" className="underline text-sm">Add property</Link>
        <Link href="/admin/societies/new" className="underline text-sm">Add society</Link>
      </div>
    </div>
  );
}