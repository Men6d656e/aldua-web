import path from "node:path";

/**
 * Uploaded images live outside /public on purpose.
 *
 * Next.js only serves files that existed in /public at build time, so images
 * written at runtime would 404. They are stored under data/uploads and streamed
 * through app/uploads/[...path]/route.ts instead.
 */
export const UPLOAD_DIR = path.join(process.cwd(), "data", "uploads");
export const UPLOAD_URL_PREFIX = "/uploads";

const MIME_BY_EXTENSION: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  avif: "image/avif",
};

export function contentTypeFor(filePath: string) {
  const extension = path.extname(filePath).slice(1).toLowerCase();
  return MIME_BY_EXTENSION[extension] ?? "application/octet-stream";
}

export function isInsideUploadDir(filePath: string) {
  const root = path.resolve(UPLOAD_DIR);
  const target = path.resolve(filePath);
  return target === root || target.startsWith(root + path.sep);
}
