import { db } from "@/lib/db";
import { properties, propertyImages, societies } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { asc } from "drizzle-orm";
import PropertyForm from "@/components/admin/PropertyForm";
import { notFound } from "next/navigation";

export default async function EditPropertyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const rows = await db.select().from(properties).where(eq(properties.id, id)).limit(1);
  if (!rows[0]) notFound();
  const images = await db.select().from(propertyImages).where(eq(propertyImages.propertyId, id)).orderBy(asc(propertyImages.sortOrder));
  const socs = await db.select().from(societies).orderBy(asc(societies.sortOrder));
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Edit property</h1>
      <PropertyForm societies={socs} initial={{ ...rows[0], images }} />
    </div>
  );
}