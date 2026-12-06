"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { societies, properties, propertyImages, metrics, siteSettings } from "@/lib/db/schema";
import { eq, isNull, and, sql } from "drizzle-orm";
import { z } from "zod";

async function requireAdmin() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) throw new Error("Unauthorized");
  return session;
}

const societySchema = z.object({
  name: z.string().min(1),
  slug: z.string().min(1),
  city: z.string().min(1).default("Faisalabad"),
  description: z.string().optional(),
  coverImage: z.string().optional(),
  isActive: z.boolean().default(true),
  sortOrder: z.number().int().default(0),
});

export async function saveSociety(input: z.infer<typeof societySchema> & { id?: string }) {
  await requireAdmin();
  const data = societySchema.parse(input);
  if (input.id) {
    await db.update(societies).set({ ...data, updatedAt: new Date() }).where(eq(societies.id, input.id));
  } else {
    await db.insert(societies).values(data);
  }
  revalidatePath("/admin/societies");
  revalidatePath("/");
  revalidatePath("/properties");
}

export async function deleteSociety(id: string) {
  await requireAdmin();
  await db.delete(societies).where(eq(societies.id, id));
  revalidatePath("/admin/societies");
}

const propertySchema = z.object({
  title: z.string().min(1),
  slug: z.string().min(1),
  societyId: z.string().uuid().nullable().optional(),
  type: z.string().default("Plot"),
  status: z.string().default("available"),
  marla: z.string(),
  price: z.number().int(),
  pricePerMarla: z.number().int().nullable().optional(),
  description: z.string().optional(),
  corner: z.boolean().default(false),
  parkFacing: z.boolean().default(false),
  possession: z.string().optional(),
  isPublished: z.boolean().default(false),
  isFeatured: z.boolean().default(false),
  featuredOrder: z.number().int().default(0),
});

export async function saveProperty(input: z.infer<typeof propertySchema> & { id?: string; images?: string[] }) {
  await requireAdmin();
  const data = propertySchema.parse(input);
  const imageUrls = (input.images ?? []).map((s) => s.trim()).filter(Boolean);
  // enforce featured max 6
  if (data.isFeatured) {
    const featuredCount = await db.select({ c: sql<number>`count(*)` }).from(properties).where(and(eq(properties.isFeatured, true), isNull(properties.deletedAt)));
    const current = Number(featuredCount[0]?.c ?? 0);
    const existing = input.id ? (await db.select().from(properties).where(eq(properties.id, input.id)).limit(1))[0] : null;
    const wasFeatured = existing?.isFeatured ?? false;
    if (!wasFeatured && current >= 6) {
      throw new Error("Maximum 6 featured properties allowed");
    }
  }
  const payload = {
    ...data,
    marla: data.marla,
    societyId: data.societyId ?? null,
    pricePerMarla: data.pricePerMarla ?? null,
    description: data.description ?? null,
    possession: data.possession ?? null,
    updatedAt: new Date(),
  };
  let propertyId = input.id;
  if (input.id) {
    await db.update(properties).set(payload).where(eq(properties.id, input.id));
  } else {
    const [created] = await db.insert(properties).values(payload as any).returning({ id: properties.id });
    propertyId = created.id;
  }
  if (propertyId) {
    await db.delete(propertyImages).where(eq(propertyImages.propertyId, propertyId));
    if (imageUrls.length) {
      await db.insert(propertyImages).values(imageUrls.map((url, i) => ({ propertyId, url, sortOrder: i })));
    }
  }
  revalidatePath("/admin/properties");
  revalidatePath("/");
  revalidatePath("/properties");
}

export async function softDeleteProperty(id: string) {
  await requireAdmin();
  await db.update(properties).set({ deletedAt: new Date(), isPublished: false, isFeatured: false, updatedAt: new Date() }).where(eq(properties.id, id));
  revalidatePath("/admin/properties");
  revalidatePath("/properties");
}

export async function saveMetric(input: { id?: string; label: string; value: string; suffix?: string; sortOrder?: number; isActive?: boolean }) {
  await requireAdmin();
  if (input.id) {
    await db.update(metrics).set({ label: input.label, value: input.value, suffix: input.suffix ?? null, sortOrder: input.sortOrder ?? 0, isActive: input.isActive ?? true }).where(eq(metrics.id, input.id));
  } else {
    await db.insert(metrics).values({ label: input.label, value: input.value, suffix: input.suffix ?? null, sortOrder: input.sortOrder ?? 0, isActive: input.isActive ?? true });
  }
  revalidatePath("/admin/homepage");
  revalidatePath("/");
}

export async function deleteMetric(id: string) {
  await requireAdmin();
  await db.delete(metrics).where(eq(metrics.id, id));
  revalidatePath("/admin/homepage");
  revalidatePath("/");
}

export async function saveSettings(input: Record<string, any>) {
  await requireAdmin();
  const existing = await db.select().from(siteSettings).limit(1);
  if (existing[0]) {
    await db.update(siteSettings).set({ ...input, updatedAt: new Date() }).where(eq(siteSettings.id, existing[0].id));
  } else {
    await db.insert(siteSettings).values(input as any);
  }
  revalidatePath("/admin/settings");
  revalidatePath("/");
}

export async function createAdminUser(input: { name: string; email: string; password: string }) {
  await requireAdmin();
  // use better auth API
  await auth.api.signUpEmail({ body: { name: input.name, email: input.email, password: input.password } });
}