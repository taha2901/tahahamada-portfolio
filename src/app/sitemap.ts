import type { MetadataRoute } from "next";
import { featuredSlugs, locales, profile, projects } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-10");
  const base = profile.site;

  const homeEntries: MetadataRoute.Sitemap = locales.map((locale) => ({
    url: `${base}/${locale}`,
    lastModified,
    changeFrequency: "weekly",
    priority: 1,
    alternates: {
      languages: {
        en: `${base}/en`,
        ar: `${base}/ar`,
      },
    },
  }));

  const projectEntries: MetadataRoute.Sitemap = projects.flatMap((project) => {
    const isFlagship = project.slug === "san-united";
    const isFeatured = featuredSlugs.includes(project.slug);
    const priority = isFlagship ? 0.95 : isFeatured ? 0.85 : 0.7;

    return locales.map((locale) => ({
      url: `${base}/${locale}/work/${project.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority,
      alternates: {
        languages: {
          en: `${base}/en/work/${project.slug}`,
          ar: `${base}/ar/work/${project.slug}`,
        },
      },
    }));
  });

  return [...homeEntries, ...projectEntries];
}
