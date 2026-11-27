import type { MetadataRoute } from "next";
import { listings } from "@/data/listings";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = `https://${site.domain}`;
  const staticPaths = ["", "/properties", "/projects", "/sell", "/about", "/contact"];

  return [
    ...staticPaths.map((path) => ({
      url: `${base}${path}`,
      lastModified: new Date(),
      changeFrequency: path === "/properties" ? ("daily" as const) : ("monthly" as const),
      priority: path === "" ? 1 : 0.8,
    })),
    ...listings.map((listing) => ({
      url: `${base}/properties/${listing.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ];
}
