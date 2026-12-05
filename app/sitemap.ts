import type { MetadataRoute } from "next";
import { routes } from "@/lib/routes";
import { siteConfig } from "@/lib/data";
import { getZones } from "@/lib/zones";

// `lastModified` is intentionally omitted for the fixed pages: a build-time
// `new Date()` would be misleading, and it is optional in the sitemap
// protocol. Zone pages use the data's own "last updated" date when it has one.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages: MetadataRoute.Sitemap = routes.map(
    ({ path, priority, changeFrequency }) => ({
      url: `${siteConfig.url}${path === "/" ? "" : path}`,
      changeFrequency,
      priority,
    }),
  );

  const { zones, asOf } = await getZones();
  const parsed = asOf ? Date.parse(asOf) : Number.NaN;
  const lastModified = Number.isNaN(parsed) ? undefined : new Date(parsed);

  const zonePages: MetadataRoute.Sitemap = zones.map((zone) => ({
    url: `${siteConfig.url}/franchise/zones/${zone.id}`,
    ...(lastModified ? { lastModified } : {}),
    changeFrequency: "weekly",
    priority: 0.4,
  }));

  return [...pages, ...zonePages];
}
