import { db } from "@/lib/db";
import { societies } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import SocietyForm from "@/components/admin/SocietyForm";
import { notFound } from "next/navigation";

export default async function EditSocietyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const rows = await db.select().from(societies).where(eq(societies.id, id)).limit(1);
  if (!rows[0]) notFound();
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Edit society</h1>
      <SocietyForm initial={rows[0]} />
    </div>
  );
}