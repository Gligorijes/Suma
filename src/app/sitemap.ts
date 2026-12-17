import type { MetadataRoute } from "next";
import { topics } from "@/lib/courses";
import { ALL_GRADIVO_LESSONS, GRADES } from "@/lib/gradivo";
import {
  PRIJEMNI_AREAS,
  PRIJEMNI_ERRORS_HREF,
  PRIJEMNI_SIMULATIONS,
  prijemniAreaHref,
  prijemniSimulationHref,
} from "@/lib/prijemni";
import { ALL_SREDNJA_LESSONS, SREDNJA_YEARS, srednjaYearHref } from "@/lib/srednja";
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
      url: absoluteUrl("/ucenje"),
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/ucenje/srednja-skola"),
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...SREDNJA_YEARS.map((year) => ({
      url: absoluteUrl(srednjaYearHref(year.year)),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...ALL_SREDNJA_LESSONS.map((entry) => ({
      url: absoluteUrl(entry.href),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    {
      url: absoluteUrl("/ucenje/prijemni"),
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...PRIJEMNI_AREAS.map((area) => ({
      url: absoluteUrl(prijemniAreaHref(area.id)),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...PRIJEMNI_SIMULATIONS.map((simulation) => ({
      url: absoluteUrl(prijemniSimulationHref(simulation.id)),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    {
      url: absoluteUrl(PRIJEMNI_ERRORS_HREF),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: absoluteUrl("/gradivo"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...GRADES.map((grade) => ({
      url: absoluteUrl(`/gradivo/${grade.grade}`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...ALL_GRADIVO_LESSONS.map((entry) => ({
      url: absoluteUrl(entry.href),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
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
