import data from "../../content/content.json";
import images from "../../content/images.json";

export const content = data;
export type Service = (typeof data.services)[number];
export type CaseStudy = (typeof data.caseStudies.items)[number];

export const site = data.site;

export function getService(slug: string) {
  return data.services.find((s) => s.slug === slug);
}
export function getCaseStudy(slug: string) {
  return data.caseStudies.items.find((c) => c.slug === slug);
}

/** True when a value is an unfilled content gap. */
export function isGap(v: unknown): v is string {
  return typeof v === "string" && v.startsWith("[CONTENT NEEDED");
}

type ImageInfo = { widths: number[]; w: number; h: number };
const imageMap = images as Record<string, ImageInfo>;

/** Responsive image info for a base path like "/images/hero" or "/images/hero.jpg". */
export function imageSet(src: string) {
  const base = src.replace(/\.(jpe?g|png|webp)$/i, "");
  const info = imageMap[base];
  if (!info) return null;
  return {
    srcSet: info.widths.map((w) => `${base}-${w}.webp ${w}w`).join(", "),
    fallback: `${base}.jpg`,
    width: info.w,
    height: info.h,
  };
}

export const SITE_URL = data.site.url;

/** Default social share image, added to every page's openGraph block. */
export const OG = [{ url: "/images/og-image.png", width: 1200, height: 630, alt: "Duanamize Global Services: Technology & Management Consulting" }];
