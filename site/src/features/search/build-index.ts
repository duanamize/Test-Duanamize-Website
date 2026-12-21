import { content, hasValue, serviceLineName, slugify } from "@/lib/content";
import type { SearchEntry } from "./match";

const join = (...parts: (string | null | undefined | string[])[]) =>
  parts
    .flat()
    .filter((p): p is string => hasValue(p))
    .join(" ");

/**
 * Every page and page section, built from content.json at build time. Legal pages are left out.
 * Order matters: equal-scoring results keep it, so pages and services come before individual stories.
 */
export function buildSearchIndex(): SearchEntry[] {
  const { home, about, approach, industries, engagement, contact, services, servicesHub, caseStudies } = content;
  // Pages are listed under their menu name, which is what visitors type and recognise;
  // the page's own headline stays searchable as body text.
  const page = (label: string, headline: string, url: string, summary: string, body = ""): SearchEntry => ({
    title: label,
    url,
    section: "Page",
    summary,
    tags: "",
    body: join(headline, body),
  });

  return [
    page("Home", "Home", "/", home.hero.lead, home.hero.title),
    page(
      "About",
      about.title,
      "/about/",
      about.lead,
      join(
        about.story,
        about.leaders.map((l) => l.name),
      ),
    ),
    page(
      "Approach",
      approach.title,
      "/approach/",
      approach.lead,
      join(approach.phases.map((p) => `${p.title} ${p.description}`)),
    ),
    page("Services", servicesHub.title, "/services/", servicesHub.lead),
    page("Success stories", caseStudies.title, "/case-studies/", caseStudies.lead),
    page("Industries", industries.title, "/industries/", industries.lead),
    page("Engagement models", engagement.title, "/engagement-models/", engagement.lead),
    page("Contact", contact.title, "/contact/", contact.lead, "enquiry email phone booking"),

    ...services.map((s) => ({
      title: s.navTitle,
      url: `/services/${s.slug}/`,
      section: "Service",
      summary: s.short,
      tags: join(s.short, s.tools),
      body: join(
        s.lead,
        s.capabilities.map((c) => `${c.title} ${c.body}`),
      ),
    })),

    ...industries.items.map((i) => ({
      title: i.name,
      url: `/industries/#${i.slug}`,
      section: "Industry",
      summary: i.body,
      tags: "",
      body: "",
    })),

    ...engagement.models.map((m) => ({
      title: m.name,
      url: `/engagement-models/#${slugify(m.name)}`,
      section: "Engagement model",
      summary: m.summary,
      tags: m.subtitle,
      body: "",
    })),

    ...caseStudies.items.map((c) => ({
      title: c.title,
      url: `/case-studies/${c.slug}/`,
      section: "Success story",
      summary: c.summaryChallenge,
      tags: join(c.industry, serviceLineName(c.serviceLine), c.technologies),
      body: join(c.executiveSummary, c.result),
    })),
  ];
}
