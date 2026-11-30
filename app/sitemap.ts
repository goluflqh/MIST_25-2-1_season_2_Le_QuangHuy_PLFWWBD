import type { MetadataRoute } from "next";
import { getAbsoluteUrl, marketingSitemapRoutes } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return marketingSitemapRoutes.map((route) => ({
    url: getAbsoluteUrl(route.path),
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
    ...(route.alternates
      ? {
          alternates: {
            languages: Object.fromEntries(
              Object.entries(route.alternates.languages).map(([lang, path]) => [
                lang,
                getAbsoluteUrl(path),
              ])
            ),
          },
        }
      : {}),
  }));
}
