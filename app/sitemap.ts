import type { MetadataRoute } from "next";
import { getPublishedProperties, getActiveSocieties } from "@/lib/db/queries";
import { site } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = `https://${site.domain}`;
  const [properties, societies] = await Promise.all([
    getPublishedProperties(),
    getActiveSocieties(),
  ]);

  const staticPaths = ["", "/properties", "/about", "/contact"];

  return [
    ...staticPaths.map((path) => ({
      url: `${base}${path}`,
      lastModified: new Date(),
      changeFrequency: path === "/properties" ? ("daily" as const) : ("monthly" as const),
      priority: path === "" ? 1 : 0.8,
    })),
    ...properties.map((p) => ({
      url: `${base}/properties/${p.slug}`,
      lastModified: p.updatedAt ?? new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...societies.map((s) => ({
      url: `${base}/properties?society=${s.slug}`,
      lastModified: s.updatedAt ?? new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
  ];
}
