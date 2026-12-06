"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import {
  societies,
  properties,
  propertyImages,
  metrics,
  siteSettings,
} from "@/lib/db/schema";
import { eq, isNull, sql } from "drizzle-orm";
import { z } from "zod";

export type ActionResult = { ok: true } | { ok: false; error: string };

async function requireAdmin() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) throw new Error("Your session expired. Sign in again.");
  return session;
}

function toError(error: unknown) {
  if (error instanceof z.ZodError) {
    return error.issues[0]?.message ?? "Check the form and try again.";
  }
  if (error instanceof Error && error.message) {
    return error.message;
  }
  return "Something went wrong. Please try again.";
}

/**
 * Server Actions never throw user-facing errors: Next.js masks thrown errors in
 * production, so forms get a useless minified React error. Returning a result
 * keeps validation messages intact.
 */
async function run(action: () => Promise<void>): Promise<ActionResult> {
  try {
    await requireAdmin();
    await action();
    return { ok: true };
  } catch (error) {
    console.error("[admin action]", error);
    return { ok: false, error: toError(error) };
  }
}

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const societySchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters.").max(120),
  slug: z
    .string()
    .trim()
    .min(1, "Slug is required.")
    .max(90)
    .regex(slugPattern, "Use lowercase letters, numbers and hyphens."),
  city: z.string().trim().min(1, "City is required.").max(80),
  description: z.string().max(1500).optional(),
  coverImage: z.string().optional(),
  isActive: z.boolean().default(true),
});

export async function saveSociety(
  input: z.infer<typeof societySchema> & { id?: string },
): Promise<ActionResult> {
  return run(async () => {
    const data = societySchema.parse(input);

    const duplicate = await db
      .select({ id: societies.id })
      .from(societies)
      .where(eq(societies.slug, data.slug))
      .limit(1);
    if (duplicate[0] && duplicate[0].id !== input.id) {
      throw new Error("Another society already uses this slug.");
    }

    const payload = {
      ...data,
      description: data.description?.trim() || null,
      coverImage: data.coverImage || null,
      updatedAt: new Date(),
    };

    if (input.id) {
      await db.update(societies).set(payload).where(eq(societies.id, input.id));
    } else {
      await db.insert(societies).values({ ...payload, sortOrder: 0 });
    }

    revalidatePath("/admin/societies");
    revalidatePath("/");
    revalidatePath("/properties");
  });
}

export async function deleteSociety(id: string): Promise<ActionResult> {
  return run(async () => {
    await db.delete(societies).where(eq(societies.id, id));
    revalidatePath("/admin/societies");
    revalidatePath("/properties");
  });
}

const propertySchema = z.object({
  title: z.string().trim().min(3, "Title must be at least 3 characters.").max(140),
  slug: z
    .string()
    .trim()
    .min(1, "Slug is required.")
    .max(90)
    .regex(slugPattern, "Use lowercase letters, numbers and hyphens."),
  societyId: z.string().uuid().nullable().optional(),
  marla: z.coerce.number().positive("Marla must be greater than 0.").max(10000),
  price: z.coerce.number().int().positive("Price is required."),
  pricePerMarla: z.coerce.number().int().positive().nullable().optional(),
  description: z.string().max(2500).optional(),
});

export async function saveProperty(
  input: z.infer<typeof propertySchema> & { id?: string; images?: string[] },
): Promise<ActionResult> {
  return run(async () => {
    const data = propertySchema.parse(input);
    const imageUrls = (input.images ?? [])
      .map((url) => url.trim())
      .filter(Boolean)
      .slice(0, 8);

    const duplicate = await db
      .select({ id: properties.id })
      .from(properties)
      .where(eq(properties.slug, data.slug))
      .limit(1);
    if (duplicate[0] && duplicate[0].id !== input.id) {
      throw new Error("Another plot already uses this slug.");
    }

    const base = {
      title: data.title,
      slug: data.slug,
      societyId: data.societyId ?? null,
      marla: String(data.marla),
      price: data.price,
      pricePerMarla: data.pricePerMarla ?? null,
      description: data.description?.trim() || null,
      isPublished: true,
      updatedAt: new Date(),
    };

    let propertyId = input.id;
    if (input.id) {
      await db.update(properties).set(base).where(eq(properties.id, input.id));
    } else {
      const [created] = await db
        .insert(properties)
        .values(base)
        .returning({ id: properties.id });
      propertyId = created.id;
    }

    if (propertyId) {
      await db
        .delete(propertyImages)
        .where(eq(propertyImages.propertyId, propertyId));
      if (imageUrls.length) {
        await db.insert(propertyImages).values(
          imageUrls.map((url, index) => ({
            propertyId,
            url,
            alt: data.title,
            sortOrder: index,
          })),
        );
      }
    }

    revalidatePath("/admin/properties");
    revalidatePath("/");
    revalidatePath("/properties");
    if (propertyId) revalidatePath(`/properties/${data.slug}`);
  });
}

export async function softDeleteProperty(id: string): Promise<ActionResult> {
  return run(async () => {
    await db
      .update(properties)
      .set({
        deletedAt: new Date(),
        isPublished: false,
        isFeatured: false,
        updatedAt: new Date(),
      })
      .where(eq(properties.id, id));
    revalidatePath("/admin/properties");
    revalidatePath("/properties");
  });
}

const metricSchema = z.object({
  id: z.string().uuid().optional(),
  label: z.string().trim().min(1, "Label is required.").max(40),
  value: z.string().trim().min(1, "Value is required.").max(12),
  suffix: z.string().trim().max(16).optional(),
  sortOrder: z.number().int().min(0).default(0),
  isActive: z.boolean().default(true),
});

export async function saveMetric(
  input: z.infer<typeof metricSchema>,
): Promise<ActionResult> {
  return run(async () => {
    const data = metricSchema.parse(input);

    if (!data.id) {
      const count = await db.select({ c: sql<number>`count(*)` }).from(metrics);
      if (Number(count[0]?.c ?? 0) >= 4) {
        throw new Error("The homepage keeps up to 4 metrics. Delete one first.");
      }
    }

    const payload = {
      label: data.label,
      value: data.value,
      suffix: data.suffix?.trim() || null,
      sortOrder: data.sortOrder,
      isActive: data.isActive,
    };

    if (data.id) {
      await db.update(metrics).set(payload).where(eq(metrics.id, data.id));
    } else {
      await db.insert(metrics).values(payload);
    }

    revalidatePath("/admin/homepage");
    revalidatePath("/");
  });
}

export async function deleteMetric(id: string): Promise<ActionResult> {
  return run(async () => {
    await db.delete(metrics).where(eq(metrics.id, id));
    revalidatePath("/admin/homepage");
    revalidatePath("/");
  });
}

const SETTINGS_KEYS = [
  "whatsapp",
  "phone",
  "email",
  "address",
  "hours",
  "facebook",
  "instagram",
  "youtube",
  "mapUrl",
  "heroTitle",
  "heroSubline",
  "heroImage",
  "ownerName",
  "ownerTitle",
  "ownerQuote",
  "ownerPhoto",
  "seoTitle",
  "seoDescription",
] as const;

const REQUIRED_SETTINGS = new Set([
  "whatsapp",
  "phone",
  "email",
  "address",
  "hours",
  "heroTitle",
  "heroSubline",
  "ownerName",
  "ownerTitle",
  "ownerQuote",
]);

export async function saveSettings(
  input: Record<string, unknown>,
): Promise<ActionResult> {
  return run(async () => {
    const payload: Record<string, string | null> = {};
    for (const key of SETTINGS_KEYS) {
      const value = input[key];
      const clean = typeof value === "string" ? value.trim() : "";
      payload[key] = clean || REQUIRED_SETTINGS.has(key) ? clean : null;
    }

    const existing = await db.select().from(siteSettings).limit(1);
    if (existing[0]) {
      await db
        .update(siteSettings)
        .set({ ...payload, updatedAt: new Date() })
        .where(eq(siteSettings.id, existing[0].id));
    } else {
      await db.insert(siteSettings).values(payload as never);
    }

    revalidatePath("/admin/settings");
    // Contact details render in the root layout's header/footer.
    revalidatePath("/", "layout");
  });
}

export async function createAdminUser(input: {
  name: string;
  email: string;
  password: string;
}): Promise<ActionResult> {
  return run(async () => {
    await auth.api.signUpEmail({
      body: { name: input.name, email: input.email, password: input.password },
    });
  });
}

export async function purgeDeletedProperties(): Promise<ActionResult> {
  return run(async () => {
    await db.delete(properties).where(sql`${properties.deletedAt} is not null`);
    revalidatePath("/admin/properties");
  });
}
