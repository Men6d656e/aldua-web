import { db } from "@/lib/db";
import { metrics } from "@/lib/db/schema";
import { asc } from "drizzle-orm";
import MetricsManager from "@/components/admin/MetricsManager";

export default async function HomepageAdminPage() {
  const ms = await db.select().from(metrics).orderBy(asc(metrics.sortOrder));
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Homepage</h1>
      <MetricsManager initial={ms as any} />
      <p className="text-sm text-muted-foreground">Featured properties are managed on each property (isFeatured). Max 6 enforced.</p>
    </div>
  );
}