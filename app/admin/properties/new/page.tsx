import { db } from "@/lib/db";
import { societies } from "@/lib/db/schema";
import { asc } from "drizzle-orm";
import PropertyForm from "@/components/admin/PropertyForm";

export default async function NewPropertyPage() {
  const socs = await db.select().from(societies).orderBy(asc(societies.sortOrder));
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">New property</h1>
      <PropertyForm societies={socs} />
    </div>
  );
}