import type { MetadataRoute } from "next";
import { content, SITE_URL } from "@/lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ["/", 1],
    ["/services/", 0.9],
    ["/case-studies/", 0.8],
    ["/approach/", 0.7],
    ["/engagement-models/", 0.8],
    ["/industries/", 0.7],
    ["/about/", 0.7],
    ["/contact/", 0.9],
    ["/privacy-policy/", 0.2],
    ["/terms-of-service/", 0.2],
    ...content.services.map((s) => [`/services/${s.slug}/`, 0.8] as const),
    ...content.caseStudies.items.map((c) => [`/case-studies/${c.slug}/`, 0.6] as const),
  ] as const;
  // No lastModified: the build time is not when a page changed, and search engines
  // stop trusting lastmod values that change on every deploy.
  return paths.map(([p, priority]) => ({
    url: `${SITE_URL}${p}`,
    changeFrequency: "monthly",
    priority: Number(priority),
  }));
}
