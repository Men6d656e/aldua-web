import { asc, eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { properties, propertyImages, societies } from "@/lib/db/schema";
import PropertyForm from "@/components/admin/PropertyForm";
import PageHeader from "@/components/admin/PageHeader";

export default async function EditPropertyPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const [rows, images, societyRows] = await Promise.all([
    db.select().from(properties).where(eq(properties.id, id)).limit(1),
    db
      .select({ url: propertyImages.url })
      .from(propertyImages)
      .where(eq(propertyImages.propertyId, id))
      .orderBy(asc(propertyImages.sortOrder)),
    db
      .select({ id: societies.id, name: societies.name })
      .from(societies)
      .orderBy(asc(societies.name)),
  ]);

  const property = rows[0];
  if (!property) notFound();

  return (
    <div>
      <PageHeader
        title="Edit plot"
        description={property.title}
      />
      <PropertyForm
        societies={societyRows}
        initial={{
          id: property.id,
          title: property.title,
          slug: property.slug,
          societyId: property.societyId,
          marla: property.marla,
          price: property.price,
          pricePerMarla: property.pricePerMarla,
          description: property.description,
          images,
        }}
      />
    </div>
  );
}
