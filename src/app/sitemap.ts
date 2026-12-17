import type { MetadataRoute } from "next";
import { topics } from "@/lib/courses";
import { absoluteUrl } from "@/lib/site";

/**
 * Public, indexable pages only. The account page is noindex and lesson URLs
 * are interactive app screens marked noindex, so neither is listed here.
 * Generated once at build time and cached by Next.js.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: absoluteUrl("/"),
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: absoluteUrl("/topics"),
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...topics.map((topic) => ({
      url: absoluteUrl(`/topics/${topic.slug}`),
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    {
      url: absoluteUrl("/learn"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: absoluteUrl("/skills"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: absoluteUrl("/checkup"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: absoluteUrl("/privacy"),
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
