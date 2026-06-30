import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { serviceSlugs } from "@/lib/services";
import { citySlugs } from "@/lib/cities";
import { guides } from "@/lib/guides";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url;
  const now = new Date();

  const staticUrls = ["", "/services", "/locations", "/guides", "/get-quote", "/about"];
  const serviceUrls = serviceSlugs.map((s) => `/services/${s}`);
  const cityUrls = citySlugs.map((c) => `/locations/${c}`);
  const intersectionUrls = citySlugs.flatMap((c) =>
    serviceSlugs.map((s) => `/locations/${c}/${s}`)
  );
  const guideUrls = guides.map((g) => `/guides/${g.slug}`);

  return [...staticUrls, ...serviceUrls, ...cityUrls, ...intersectionUrls, ...guideUrls].map(
    (path) => ({
      url: `${base}${path}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: path === "" ? 1 : path.includes("/locations/") && path.split("/").length > 3 ? 0.8 : 0.6,
    })
  );
}
