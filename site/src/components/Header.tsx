"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown, ChevronLeft, ChevronRight, Menu, X } from "lucide-react";

type NavService = { slug: string; title: string; short: string };

const LINKS = [
  { label: "Industries", href: "/industries/" },
  { label: "Success stories", href: "/case-studies/" },
  { label: "Approach", href: "/approach/" },
  { label: "Engagement models", href: "/engagement-models/" },
  { label: "About", href: "/about/" },
];

export default function Header({ services, logo, cta }: { services: NavService[]; logo: { src: string; alt: string }; cta: { label: string; href: string } }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [svcOpen, setSvcOpen] = useState(false);
  const [mobileSvc, setMobileSvc] = useState(false);
  const pathname = usePathname();
  const panelId = useId();
  const svcRef = useRef<HTMLLIElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstMobileLink = useRef<HTMLAnchorElement>(null);

  // close menus on route change
  useEffect(() => { setMenuOpen(false); setSvcOpen(false); setMobileSvc(false); }, [pathname]);

  // Escape closes; click outside closes the desktop panel
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (menuOpen) { setMenuOpen(false); toggleRef.current?.focus(); }
      setSvcOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      if (svcRef.current && !svcRef.current.contains(e.target as Node)) setSvcOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("click", onClick); };
  }, [menuOpen]);

  // lock page scroll behind the mobile menu
  useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? "hidden" : "";
    if (menuOpen) firstMobileLink.current?.focus();
    return () => { document.documentElement.style.overflow = ""; };
  }, [menuOpen]);

  const isActive = (href: string) => pathname?.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <div className="container-site flex h-[4.5rem] items-center gap-4 xl:gap-6">
        <Link href="/" className="flex flex-none items-center gap-3">
          <img src={logo.src} alt="" width={54} height={48} className="h-12 w-auto" />
          <span className="sr-only sm:hidden">Duanamize Global Services home</span>
          <span className="hidden font-display text-[1.05rem] font-bold leading-tight text-ink sm:block">
            Duanamize <span className="block text-xs font-semibold tracking-wide text-navy">Global Services</span>
          </span>
        </Link>

        <nav aria-label="Main" className="ml-auto hidden xl:block">
          <ul className="flex items-center gap-1">
            <li ref={svcRef} className="relative">
              <button
                type="button"
                aria-expanded={svcOpen}
                aria-controls={panelId}
                onClick={() => setSvcOpen((v) => !v)}
                className={`flex min-h-11 items-center gap-1 rounded-full px-2.5 text-[0.95rem] font-medium text-ink 2xl:px-3 2xl:text-base hover:bg-blue-tint ${isActive("/services") ? "text-action" : ""}`}
              >
                Services <ChevronDown aria-hidden className={`h-4 w-4 transition-transform ${svcOpen ? "rotate-180" : ""}`} />
              </button>
              <div
                id={panelId}
                hidden={!svcOpen}
                className="absolute left-1/2 top-full mt-3 w-[min(44rem,90vw)] -translate-x-1/2 rounded-[var(--radius-card)] border border-line bg-white p-6 shadow-[var(--shadow-card-hover)]"
              >
                <p className="eyebrow mb-3">Our services</p>
                <ul className="grid grid-cols-2 gap-1">
                  {services.map((s) => (
                    <li key={s.slug}>
                      <Link href={`/services/${s.slug}/`} className="block rounded-xl p-3 hover:bg-blue-tint">
                        <span className="block font-semibold text-ink">{s.title}</span>
                        <span className="mt-0.5 block text-sm text-muted">{s.short}</span>
                      </Link>
                    </li>
                  ))}
                  <li className="col-span-2 mt-2 border-t border-line pt-3">
                    <Link href="/services/" className="inline-flex min-h-11 items-center gap-1 px-3 font-semibold text-action hover:underline">
                      All services <ChevronRight aria-hidden className="h-4 w-4" />
                    </Link>
                  </li>
                </ul>
              </div>
            </li>
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={isActive(l.href) ? "page" : undefined}
                  className={`flex min-h-11 items-center whitespace-nowrap rounded-full px-2.5 text-[0.95rem] font-medium hover:bg-blue-tint 2xl:px-3 2xl:text-base ${isActive(l.href) ? "text-action" : "text-ink"}`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link href={cta.href} data-track="cta_header" className="ml-auto hidden min-h-11 items-center rounded-full bg-action px-5 font-semibold text-white hover:bg-navy sm:inline-flex xl:ml-2">
          {cta.label}
        </Link>

        <button
          ref={toggleRef}
          type="button"
          className="-mr-2 ml-auto flex h-12 w-12 items-center justify-center rounded-full text-ink hover:bg-blue-tint sm:ml-0 xl:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => { setMenuOpen((v) => !v); setMobileSvc(false); }}
        >
          {menuOpen ? <X aria-hidden className="h-6 w-6" /> : <Menu aria-hidden className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile and tablet: full-screen drill-down menu (reference pattern) */}
      <div
        id="mobile-menu"
        hidden={!menuOpen}
        className="fixed inset-x-0 bottom-0 top-[4.5rem] overflow-y-auto overscroll-contain bg-white pb-[max(1.5rem,env(safe-area-inset-bottom))] xl:hidden"
      >
        <nav aria-label="Mobile" className="container-site py-4">
          {!mobileSvc ? (
            <ul className="divide-y divide-line">
              <li>
                <button type="button" onClick={() => setMobileSvc(true)} className="flex min-h-14 w-full items-center justify-between text-left text-lg font-semibold text-ink">
                  Services <ChevronRight aria-hidden className="h-5 w-5" />
                </button>
              </li>
              {LINKS.map((l, i) => (
                <li key={l.href}>
                  <Link ref={i === 0 ? firstMobileLink : undefined} href={l.href} className="flex min-h-14 items-center text-lg font-semibold text-ink">{l.label}</Link>
                </li>
              ))}
              <li>
                <Link href="/contact/" className="flex min-h-14 items-center text-lg font-semibold text-ink">Contact</Link>
              </li>
            </ul>
          ) : (
            <div>
              <button type="button" onClick={() => setMobileSvc(false)} className="flex min-h-12 items-center gap-1 font-semibold text-action">
                <ChevronLeft aria-hidden className="h-5 w-5" /> Back
              </button>
              <p className="eyebrow mb-2 mt-4">Services</p>
              <ul className="divide-y divide-line">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}/`} className="block py-3.5">
                      <span className="block text-lg font-semibold text-ink">{s.title}</span>
                      <span className="block text-sm text-muted">{s.short}</span>
                    </Link>
                  </li>
                ))}
                <li><Link href="/services/" className="flex min-h-14 items-center font-semibold text-action">All services</Link></li>
              </ul>
            </div>
          )}
          <Link href={cta.href} className="mt-6 flex min-h-12 items-center justify-center rounded-full bg-action px-6 font-semibold text-white hover:bg-navy">
            {cta.label}
          </Link>
        </nav>
      </div>
    </header>
  );
}
