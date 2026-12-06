import { asc } from "drizzle-orm";
import { db } from "@/lib/db";
import { metrics } from "@/lib/db/schema";
import MetricsManager from "@/components/admin/MetricsManager";
import PageHeader from "@/components/admin/PageHeader";

export const dynamic = "force-dynamic";

export default async function HomepageAdminPage() {
  const rows = await db.select().from(metrics).orderBy(asc(metrics.sortOrder));

  return (
    <div className="space-y-6">
      <PageHeader
        title="Homepage"
        description="The four-number band under the hero. Keep each value short so it reads at a glance."
      />
      <MetricsManager
        initial={rows.map((metric) => ({
          id: metric.id,
          label: metric.label,
          value: metric.value,
          suffix: metric.suffix,
          sortOrder: metric.sortOrder,
          isActive: metric.isActive,
        }))}
      />
    </div>
  );
}
