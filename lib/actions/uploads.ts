"use server";

import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { UPLOAD_DIR, UPLOAD_URL_PREFIX } from "@/lib/uploads";

const MAX_BYTES = 5 * 1024 * 1024;

const ALLOWED_TYPES = new Map([
  ["image/jpeg", "jpg"],
  ["image/png", "png"],
  ["image/webp", "webp"],
  ["image/avif", "avif"],
]);

export type UploadResult =
  | { ok: true; url: string }
  | { ok: false; error: string };

/**
 * Store one image on local disk.
 *
 * The file is kept under data/uploads (not /public) because Next.js only serves
 * /public files that existed at build time. The route at /uploads/[...path]
 * streams them back. Swap this action for S3/R2 later without touching the
 * forms: they only need a URL back.
 */
export async function uploadImage(formData: FormData): Promise<UploadResult> {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) {
      return { ok: false, error: "Your session expired. Sign in again." };
    }

    const file = formData.get("file");
    if (!(file instanceof File)) {
      return { ok: false, error: "Choose an image to upload." };
    }
    if (file.size === 0) {
      return { ok: false, error: "That file is empty." };
    }
    if (file.size > MAX_BYTES) {
      return { ok: false, error: "Images must be 5 MB or smaller." };
    }

    const extension = ALLOWED_TYPES.get(file.type);
    if (!extension) {
      return { ok: false, error: "Use a JPG, PNG, WebP or AVIF image." };
    }

    const now = new Date();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const relativeDir = path.posix.join(String(now.getFullYear()), month);
    const absoluteDir = path.join(UPLOAD_DIR, relativeDir);
    await mkdir(absoluteDir, { recursive: true });

    const filename = `${randomUUID()}.${extension}`;
    const bytes = Buffer.from(await file.arrayBuffer());
    await writeFile(path.join(absoluteDir, filename), bytes);

    return { ok: true, url: `${UPLOAD_URL_PREFIX}/${relativeDir}/${filename}` };
  } catch (error) {
    console.error("[upload action]", error);
    return {
      ok: false,
      error: "Could not save the image. Try again in a moment.",
    };
  }
}
