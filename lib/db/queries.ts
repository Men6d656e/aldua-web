import { db } from "@/lib/db";
import {
  societies,
  properties,
  propertyImages,
  metrics,
  siteSettings,
} from "@/lib/db/schema";
import { eq, and, isNull, asc, desc, inArray } from "drizzle-orm";

type PropertyRow = typeof properties.$inferSelect;
type SocietyRow = typeof societies.$inferSelect;
type PropertyImageRow = typeof propertyImages.$inferSelect;

export type PropertyWithRelations = PropertyRow & {
  society: SocietyRow | null;
  images: PropertyImageRow[];
};

/** Attach the society and ordered images every public card needs. */
async function attachRelations(rows: PropertyRow[]): Promise<PropertyWithRelations[]> {
  if (!rows.length) return [];

  const societyIds = Array.from(
    new Set(rows.map((row) => row.societyId).filter((id): id is string => Boolean(id))),
  );
  const propertyIds = rows.map((row) => row.id);

  const [societyRows, imageRows] = await Promise.all([
    societyIds.length
      ? db.select().from(societies).where(inArray(societies.id, societyIds))
      : Promise.resolve([] as SocietyRow[]),
    db
      .select()
      .from(propertyImages)
      .where(inArray(propertyImages.propertyId, propertyIds))
      .orderBy(asc(propertyImages.sortOrder)),
  ]);

  const societyMap = new Map(societyRows.map((row) => [row.id, row]));
  const imageMap = new Map<string, PropertyImageRow[]>();
  for (const image of imageRows) {
    const list = imageMap.get(image.propertyId) ?? [];
    list.push(image);
    imageMap.set(image.propertyId, list);
  }

  return rows.map((row) => ({
    ...row,
    society: row.societyId ? societyMap.get(row.societyId) ?? null : null,
    images: imageMap.get(row.id) ?? [],
  }));
}

export async function getActiveSocieties() {
  return db
    .select()
    .from(societies)
    .where(eq(societies.isActive, true))
    .orderBy(asc(societies.sortOrder));
}

export async function getAllSocieties() {
  return db.select().from(societies).orderBy(asc(societies.sortOrder));
}

export async function getSocietyBySlug(slug: string) {
  const rows = await db.select().from(societies).where(eq(societies.slug, slug)).limit(1);
  return rows[0] ?? null;
}

export async function getPublishedProperties(filters?: {
  societySlug?: string;
  size?: number;
  priceMin?: number;
  priceMax?: number;
  sort?: string;
}): Promise<PropertyWithRelations[]> {
  const conditions = [eq(properties.isPublished, true), isNull(properties.deletedAt)];
  const rows = await db
    .select()
    .from(properties)
    .where(and(...conditions))
    .orderBy(desc(properties.createdAt));

  let filtered = rows;

  if (filters?.societySlug) {
    const society = await getSocietyBySlug(filters.societySlug);
    filtered = society ? filtered.filter((p) => p.societyId === society.id) : [];
  }
  if (filters?.size) {
    filtered = filtered.filter((p) => Number(p.marla) === filters.size);
  }
  if (filters?.priceMin != null) {
    filtered = filtered.filter((p) => p.price >= filters.priceMin!);
  }
  if (filters?.priceMax != null) {
    filtered = filtered.filter((p) => p.price <= filters.priceMax!);
  }
  if (filters?.sort === "price-asc") filtered.sort((a, b) => a.price - b.price);
  if (filters?.sort === "price-desc") filtered.sort((a, b) => b.price - a.price);
  if (filters?.sort === "size-asc") {
    filtered.sort((a, b) => Number(a.marla) - Number(b.marla));
  }
  if (filters?.sort === "oldest") {
    filtered.sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
  }

  return attachRelations(filtered);
}

export async function getPropertyBySlug(slug: string) {
  const rows = await db
    .select()
    .from(properties)
    .where(and(eq(properties.slug, slug), isNull(properties.deletedAt)))
    .limit(1);
  if (!rows[0]) return null;
  const [prop] = await attachRelations([rows[0]]);
  return prop;
}

export async function getFeaturedProperties(limit = 6): Promise<PropertyWithRelations[]> {
  const rows = await db
    .select()
    .from(properties)
    .where(
      and(
        eq(properties.isPublished, true),
        eq(properties.isFeatured, true),
        isNull(properties.deletedAt),
      ),
    )
    .orderBy(asc(properties.featuredOrder))
    .limit(limit);
  return attachRelations(rows);
}

export async function getActiveMetrics() {
  return db
    .select()
    .from(metrics)
    .where(eq(metrics.isActive, true))
    .orderBy(asc(metrics.sortOrder))
    .limit(4);
}

export async function getSiteSettings() {
  const rows = await db.select().from(siteSettings).limit(1);
  if (rows[0]) return rows[0];
  const [created] = await db.insert(siteSettings).values({}).returning();
  return created;
}

export async function getSimilarProperties(
  prop: { id: string; societyId: string | null; marla: string; price: number },
  limit = 3,
): Promise<PropertyWithRelations[]> {
  const all = await db
    .select()
    .from(properties)
    .where(and(eq(properties.isPublished, true), isNull(properties.deletedAt)));

  const marlaNum = Number(prop.marla);
  const candidates = all.filter(
    (p) => p.id !== prop.id && (prop.societyId ? p.societyId === prop.societyId : true),
  );

  const scored = candidates.map((p) => {
    const sizeDiff = Math.abs(Number(p.marla) - marlaNum);
    const priceDiff = prop.price > 0 ? Math.abs(p.price - prop.price) / prop.price : 0;
    return { p, score: sizeDiff + priceDiff };
  });
  scored.sort((a, b) => a.score - b.score);

  return attachRelations(scored.slice(0, limit).map((item) => item.p));
}

/** Available plot count per society, derived from published properties. */
export async function getPublishedPlotCountsBySociety(): Promise<Map<string, number>> {
  const rows = await db
    .select({ societyId: properties.societyId })
    .from(properties)
    .where(and(eq(properties.isPublished, true), isNull(properties.deletedAt)));

  const counts = new Map<string, number>();
  for (const row of rows) {
    if (!row.societyId) continue;
    counts.set(row.societyId, (counts.get(row.societyId) ?? 0) + 1);
  }
  return counts;
}
