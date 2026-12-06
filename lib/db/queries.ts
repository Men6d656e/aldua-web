import { db } from "@/lib/db";
import { societies, properties, propertyImages, metrics, siteSettings } from "@/lib/db/schema";
import { eq, and, isNull, asc, desc, sql } from "drizzle-orm";

export async function getActiveSocieties() {
  return db.select().from(societies).where(eq(societies.isActive, true)).orderBy(asc(societies.sortOrder));
}

export async function getAllSocieties() {
  return db.select().from(societies).orderBy(asc(societies.sortOrder));
}

export async function getSocietyBySlug(slug: string) {
  const rows = await db.select().from(societies).where(eq(societies.slug, slug)).limit(1);
  return rows[0] ?? null;
}

export async function getPublishedProperties(filters?: { societySlug?: string; size?: number; priceMin?: number; priceMax?: number; sort?: string }) {
  const conditions = [eq(properties.isPublished, true), isNull(properties.deletedAt)];
  let q = db.select().from(properties).where(and(...conditions));
  // filtering done in memory for simplicity given small inventory
  const rows = await q.orderBy(desc(properties.createdAt));
  let filtered = rows;
  if (filters?.societySlug) {
    const soc = await getSocietyBySlug(filters.societySlug);
    if (soc) filtered = filtered.filter((p) => p.societyId === soc.id);
  }
  if (filters?.size) filtered = filtered.filter((p) => Number(p.marla) === filters.size);
  if (filters?.priceMin != null) filtered = filtered.filter((p) => p.price >= filters.priceMin!);
  if (filters?.priceMax != null) filtered = filtered.filter((p) => p.price <= filters.priceMax!);
  if (filters?.sort === "price-asc") filtered.sort((a, b) => a.price - b.price);
  if (filters?.sort === "price-desc") filtered.sort((a, b) => b.price - a.price);
  if (filters?.sort === "size-asc") filtered.sort((a, b) => Number(a.marla) - Number(b.marla));
  return filtered;
}

export async function getPropertyBySlug(slug: string) {
  const rows = await db.select().from(properties).where(and(eq(properties.slug, slug), isNull(properties.deletedAt))).limit(1);
  if (!rows[0]) return null;
  const prop = rows[0];
  const images = await db.select().from(propertyImages).where(eq(propertyImages.propertyId, prop.id)).orderBy(asc(propertyImages.sortOrder));
  const society = prop.societyId ? (await db.select().from(societies).where(eq(societies.id, prop.societyId)).limit(1))[0] : null;
  return { ...prop, images, society: society ?? null };
}

export async function getFeaturedProperties(limit = 6) {
  return db.select().from(properties).where(and(eq(properties.isPublished, true), eq(properties.isFeatured, true), isNull(properties.deletedAt))).orderBy(asc(properties.featuredOrder)).limit(limit);
}

export async function getActiveMetrics() {
  return db.select().from(metrics).where(eq(metrics.isActive, true)).orderBy(asc(metrics.sortOrder)).limit(4);
}

export async function getSiteSettings() {
  const rows = await db.select().from(siteSettings).limit(1);
  if (rows[0]) return rows[0];
  // create default
  const [created] = await db.insert(siteSettings).values({}).returning();
  return created;
}

export async function getSimilarProperties(prop: { id: string; societyId: string | null; marla: string; price: number }, limit = 3) {
  const all = await db.select().from(properties).where(and(eq(properties.isPublished, true), isNull(properties.deletedAt)));
  const marlaNum = Number(prop.marla);
  const filtered = all.filter((p) => p.id !== prop.id && (prop.societyId ? p.societyId === prop.societyId : true));
  // score
  const scored = filtered.map((p) => {
    const mDiff = Math.abs(Number(p.marla) - marlaNum);
    const priceDiff = Math.abs(p.price - prop.price) / prop.price;
    return { p, score: mDiff + priceDiff };
  });
  scored.sort((a, b) => a.score - b.score);
  return scored.slice(0, limit).map((s) => s.p);
}