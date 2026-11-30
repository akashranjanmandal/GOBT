import type { MetadataRoute } from "next";
import { WORKS } from "@/lib/content";
import { SERVICE_PAGES, SITE, servicePath, workPath } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE.url, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE.url}/contact`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE.url}/about`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE.url}/hire-developers`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE.url}/kolkata`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE.url}/academy`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE.url}/academy/form`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE.url}/referral`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE.url}/referral/terms`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE.url}/certificates`, changeFrequency: "weekly", priority: 0.5 },
    { url: `${SITE.url}/careers`, changeFrequency: "weekly", priority: 0.7 },
    ...SERVICE_PAGES.map((s) => ({
      url: `${SITE.url}${servicePath(s.slug)}`,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...WORKS.map((w) => ({
      url: `${SITE.url}${workPath(w.title)}`,
      changeFrequency: "yearly" as const,
      priority: 0.7,
      images: [`${SITE.url}${w.image}`],
    })),
    { url: `${SITE.url}/privacy`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE.url}/terms`, changeFrequency: "yearly", priority: 0.2 },
  ];
}
