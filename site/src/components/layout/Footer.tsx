import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { content, isGap } from "@/lib/content";
import { ContentNeeded } from "@/components/ui";
import CookieSettingsLink from "@/features/consent/CookieSettingsLink";

export default function Footer() {
  const { site, services } = content;
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line bg-surface-alt pb-[env(safe-area-inset-bottom)]">
      <div className="container-site grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Link href="/" className="inline-flex items-center gap-3">
            <img src={site.logo.src} alt="" width={54} height={48} className="h-12 w-auto" loading="lazy" />
            <span className="font-display font-bold leading-tight text-ink">
              Duanamize <span className="block text-xs font-semibold tracking-wide text-navy">Global Services</span>
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-sm">{site.footerDescription}</p>
          {isGap(site.registeredOffice) ? (
            <ContentNeeded text={site.registeredOffice} />
          ) : (
            <p className="mt-1 text-sm text-muted">{site.registeredOffice}</p>
          )}
        </div>
        <nav aria-labelledby="f-services">
          <h2 id="f-services" className="eyebrow mb-4 !text-ink">
            Services
          </h2>
          <ul className="space-y-1 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}/`}
                  className="inline-flex min-h-10 items-center hover:text-action hover:underline"
                >
                  {s.navTitle}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-labelledby="f-company">
          <h2 id="f-company" className="eyebrow mb-4 !text-ink">
            Company
          </h2>
          <ul className="space-y-1 text-sm">
            {[
              ["About", "/about/"],
              ["Success stories", "/case-studies/"],
              ["Industries", "/industries/"],
              ["Approach", "/approach/"],
              ["Engagement models", "/engagement-models/"],
              ["Contact", "/contact/"],
            ].map(([l, h]) => (
              <li key={h}>
                <Link href={h} className="inline-flex min-h-10 items-center hover:text-action hover:underline">
                  {l}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="eyebrow mb-4 !text-ink">Contact</h2>
          <ul className="space-y-3 text-sm">
            <li>
              <a
                href={`mailto:${site.contact.email}`}
                data-track="email_click"
                className="inline-flex min-h-10 items-center gap-2 break-all hover:text-action hover:underline"
              >
                <Mail aria-hidden className="h-4 w-4 flex-none" />
                {site.contact.email}
              </a>
            </li>
            <li>
              <a
                href={site.contact.phoneHref}
                data-track="phone_click"
                className="inline-flex min-h-10 items-center gap-2 hover:text-action hover:underline"
              >
                <Phone aria-hidden className="h-4 w-4 flex-none" />
                {site.contact.phone}
              </a>
            </li>
            <li className="flex gap-2">
              <MapPin aria-hidden className="mt-0.5 h-4 w-4 flex-none" />
              <span>
                {site.contact.office.address}, {site.contact.office.country}
              </span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container-site flex flex-col gap-3 py-6 text-sm text-muted md:flex-row md:items-center md:justify-between">
          <p>
            &copy; {year} {site.copyright}
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            <li>
              <Link
                href="/privacy-policy/"
                className="inline-flex min-h-10 items-center hover:text-action hover:underline"
              >
                Privacy policy
              </Link>
            </li>
            <li>
              <Link
                href="/terms-of-service/"
                className="inline-flex min-h-10 items-center hover:text-action hover:underline"
              >
                Terms of service
              </Link>
            </li>
            <li>
              <CookieSettingsLink />
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
