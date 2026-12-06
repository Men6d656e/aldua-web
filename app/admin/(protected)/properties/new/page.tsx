import { asc } from "drizzle-orm";
import { db } from "@/lib/db";
import { societies } from "@/lib/db/schema";
import PropertyForm from "@/components/admin/PropertyForm";
import PageHeader from "@/components/admin/PageHeader";

export default async function NewPropertyPage() {
  const rows = await db
    .select({ id: societies.id, name: societies.name })
    .from(societies)
    .orderBy(asc(societies.name));

  return (
    <div>
      <PageHeader
        title="New plot"
        description="Add the plot, its size, price and photos. It publishes immediately."
      />
      <PropertyForm societies={rows} />
    </div>
  );
}
