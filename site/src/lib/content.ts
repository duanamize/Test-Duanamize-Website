import data from "../../content/content.json";
import images from "../../content/images.json";

export type Service = (typeof data.services)[number] & {
  howWeBuildTitle?: string;
  howWeBuild?: { title: string; duration: string; body: string }[];
  deliveryNote?: string;
};

type Group = { title: string; items: string[] };
export type Result = { label: string; value: string; /** a target, not an achieved result */ target?: boolean };
export type CaseStudy = {
  slug: string;
  /** false = draft: not built as a page and not listed anywhere */
  published: boolean;
  title: string;
  detailTitle: string;
  serviceLine: string;
  industry: string;
  region: string;
  deliveredVia: string;
  status: string;
  duration: string;
  engagement: string;
  team: string;
  result: string;
  /** Shown only when approved under the ROI rule; null hides it everywhere. */
  roi: string | null;
  summaryChallenge: string;
  executiveSummary: string;
  technologies: string[];
  relatedServices: string[];
  image: string | null;
  imageAlt: string;
  programmeNote?: string;
  keyTechnologies?: string[];
  verticalsIntro?: string;
  verticals?: string[];
  challenge: { title: string; body: string; groups?: Group[] };
  solution: { title: string; body: string; methodology?: string; groups?: Group[]; framework?: Group[] };
  process?: {
    phases: { title: string; duration: string; activities: string[]; deliverables: string[] }[];
    engagement?: Group[];
    challenges?: { challenge: string; solution: string }[];
  };
  processResults: Result[];
  businessResults: Result[];
  qualitative?: string[];
  longTerm?: string[];
  insights?: { worked: string[]; challenges: string[]; recommendations: string[]; leadership: string[] };
};

const allCases: CaseStudy[] = data.caseStudies.items;
/** Published stories only. Drafts (published: false) are never built or listed. */
const cases = allCases.filter((c) => c.published);
const services: Service[] = data.services;

export const content = { ...data, services, caseStudies: { ...data.caseStudies, items: cases } };

export const site = data.site;

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
export function getCaseStudy(slug: string) {
  return cases.find((c) => c.slug === slug);
}
export function serviceLineName(slug: string) {
  return services.find((s) => s.slug === slug)?.navTitle ?? slug;
}

/** URL fragment for a heading or card, e.g. "Discovery sprint" -> "discovery-sprint". */
export function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

/** True when a value is an unfilled content gap. */
export function isGap(v: unknown): v is string {
  return typeof v === "string" && v.startsWith("[CONTENT NEEDED");
}

const SHOW_GAPS = process.env.NEXT_PUBLIC_SHOW_GAPS === "true";
/** True when a value should be rendered: filled in, or a gap marker in a preview build. */
export function hasValue(v: string | null | undefined): v is string {
  return !!v && (SHOW_GAPS || !isGap(v));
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
export const OG = [
  {
    url: "/images/og-image.png",
    width: 1200,
    height: 630,
    alt: "Duanamize Global Services: process-first AI consulting",
  },
];
