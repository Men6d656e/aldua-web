import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { societies } from "@/lib/db/schema";
import SocietyForm from "@/components/admin/SocietyForm";
import PageHeader from "@/components/admin/PageHeader";

export default async function EditSocietyPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const rows = await db
    .select()
    .from(societies)
    .where(eq(societies.id, id))
    .limit(1);
  const society = rows[0];
  if (!society) notFound();

  return (
    <div>
      <PageHeader title="Edit society" description={society.name} />
      <SocietyForm
        initial={{
          id: society.id,
          name: society.name,
          slug: society.slug,
          city: society.city,
          description: society.description,
          coverImage: society.coverImage,
          isActive: society.isActive,
        }}
      />
    </div>
  );
}
