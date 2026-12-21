"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import SearchDialog from "@/features/search/SearchDialog";

type NavService = { slug: string; title: string; short: string };

const LINKS = [
  { label: "Industries", href: "/industries/" },
  { label: "Success stories", href: "/case-studies/" },
  { label: "Approach", href: "/approach/" },
  { label: "About", href: "/about/" },
  { label: "Contact", href: "/contact/" },
];

/** Links in the horizontal scrolling bar used below desktop width (no hamburger menu). */
const STRIP = [{ label: "Home", href: "/" }, { label: "Services", href: "/services/" }, ...LINKS];

export default function Header({
  services,
  logo,
  cta,
}: {
  services: NavService[];
  logo: { src: string; alt: string };
  cta: { label: string; href: string };
}) {
  const [svcOpen, setSvcOpen] = useState(false);
  const [edges, setEdges] = useState({ left: false, right: false });
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const panelId = useId();
  const svcRef = useRef<HTMLLIElement>(null);
  const strip = useRef<HTMLUListElement>(null);

  // Close the services menu when the route changes (state adjusted during render, not in an effect)
  const [prevPath, setPrevPath] = useState(pathname);
  if (pathname !== prevPath) {
    setPrevPath(pathname);
    setSvcOpen(false);
  }

  // Engagement models sits under Approach, so it highlights Approach
  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : !!pathname?.startsWith(href) || (href === "/approach/" && !!pathname?.startsWith("/engagement-models"));

  // Show the left/right scroll hints only when there is more to scroll
  const updateEdges = useCallback(() => {
    const el = strip.current;
    if (!el) return;
    setEdges({ left: el.scrollLeft > 4, right: el.scrollLeft + el.clientWidth < el.scrollWidth - 4 });
  }, []);

  useEffect(() => {
    // keep the current page's link visible in the scrolling bar
    const active = strip.current?.querySelector<HTMLElement>('[aria-current="page"]');
    if (active && strip.current) {
      const s = strip.current;
      s.scrollLeft = Math.max(0, active.offsetLeft - s.clientWidth / 2 + active.clientWidth / 2);
    }
    updateEdges();
  }, [pathname, updateEdges]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSvcOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      if (svcRef.current && !svcRef.current.contains(e.target as Node)) setSvcOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    window.addEventListener("resize", updateEdges);
    // Lift the header with a shadow once the page scrolls under it
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
      window.removeEventListener("resize", updateEdges);
      window.removeEventListener("scroll", onScroll);
    };
  }, [updateEdges]);

  const nudge = (dir: 1 | -1) =>
    strip.current?.scrollBy({ left: dir * strip.current.clientWidth * 0.6, behavior: "smooth" });

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-white/95 backdrop-blur transition-[box-shadow,border-color] duration-300 supports-[backdrop-filter]:bg-white/85 ${scrolled ? "border-transparent shadow-[0_6px_24px_rgb(15_42_68/0.10)]" : "border-line"}`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <div className="container-site flex h-16 items-center gap-4 xl:h-[4.5rem] xl:gap-6">
        <Link href="/" className="flex min-w-0 flex-none items-center gap-3">
          <img src={logo.src} alt="" width={54} height={48} className="h-10 w-auto xl:h-12" />
          <span className="font-display text-[1rem] font-bold leading-tight text-ink xl:text-[1.05rem]">
            Duanamize <span className="block text-xs font-semibold tracking-wide text-navy">Global Services</span>
          </span>
        </Link>

        {/* Desktop: single row with services mega menu */}
        <nav aria-label="Main" className="ml-auto hidden xl:block">
          <ul className="flex items-center gap-1">
            <li ref={svcRef} className="relative">
              <button
                type="button"
                aria-expanded={svcOpen}
                aria-controls={panelId}
                onClick={() => setSvcOpen((v) => !v)}
                className={`flex min-h-11 items-center gap-1 rounded-full px-2.5 text-[0.95rem] font-medium transition-colors duration-150 hover:bg-blue-tint 2xl:px-3 2xl:text-base ${isActive("/services") ? "text-action" : "text-ink"}`}
              >
                Services{" "}
                <ChevronDown aria-hidden className={`h-4 w-4 transition-transform ${svcOpen ? "rotate-180" : ""}`} />
              </button>
              <div
                id={panelId}
                // visibility:hidden (not display:none) so the panel can fade and slide; it still leaves the tab order when closed
                className={`absolute left-1/2 top-full mt-3 w-[min(30rem,90vw)] -translate-x-1/2 rounded-[var(--radius-card)] border border-line bg-white p-6 shadow-[var(--shadow-card-hover)] transition-[opacity,transform,visibility] duration-200 ease-out ${svcOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"}`}
              >
                <p className="eyebrow mb-3">Our services</p>
                <ul className="grid gap-1">
                  {services.map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={`/services/${s.slug}/`}
                        className="block rounded-xl p-3 transition-colors duration-150 hover:bg-blue-tint"
                      >
                        <span className="block font-semibold text-ink">{s.title}</span>
                        <span className="mt-0.5 block text-sm text-muted">{s.short}</span>
                      </Link>
                    </li>
                  ))}
                  <li className="mt-2 border-t border-line pt-3">
                    <Link
                      href="/services/"
                      className="inline-flex min-h-11 items-center gap-1 px-3 font-semibold text-action hover:underline"
                    >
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
                  className={`flex min-h-11 items-center whitespace-nowrap rounded-full px-2.5 text-[0.95rem] font-medium transition-colors duration-150 hover:bg-blue-tint 2xl:px-3 2xl:text-base ${isActive(l.href) ? "text-action" : "text-ink"}`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex-none xl:ml-0">
          <SearchDialog />
        </div>
        <Link
          href={cta.href}
          data-track="cta_header"
          className="btn-motion ml-1 inline-flex min-h-11 flex-none items-center whitespace-nowrap rounded-full bg-action px-4 text-sm font-semibold text-white hover:bg-navy sm:px-5 sm:text-base xl:ml-2"
        >
          <span className="sm:hidden">Book a call</span>
          <span className="hidden sm:inline">{cta.label}</span>
        </Link>
      </div>

      {/* Phones, tablets and small laptops: horizontal scrolling menu bar */}
      <div className="relative border-t border-line xl:hidden">
        <nav aria-label="Main" className="container-site">
          <ul
            ref={strip}
            onScroll={updateEdges}
            className="-mx-1 flex gap-1 overflow-x-auto px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {STRIP.map((l) => {
              const active = isActive(l.href);
              return (
                <li key={l.href} className="flex-none">
                  <Link
                    href={l.href}
                    aria-current={active ? "page" : undefined}
                    className={`flex h-12 items-center whitespace-nowrap border-b-[3px] px-3 text-[0.95rem] font-medium transition-colors ${active ? "border-action text-ink" : "border-transparent text-muted hover:text-ink"}`}
                  >
                    {l.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        {/* scroll hints: fade plus a small arrow at each edge that still has links */}
        <div
          aria-hidden
          className={`pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-white to-transparent transition-opacity ${edges.left ? "opacity-100" : "opacity-0"}`}
        />
        <div
          aria-hidden
          className={`pointer-events-none absolute inset-y-0 right-0 w-14 bg-gradient-to-l from-white via-white/80 to-transparent transition-opacity ${edges.right ? "opacity-100" : "opacity-0"}`}
        />
        {edges.left && (
          <button
            type="button"
            tabIndex={-1}
            aria-hidden
            onClick={() => nudge(-1)}
            className="absolute left-1 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink shadow-sm ring-1 ring-line"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
        )}
        {edges.right && (
          <button
            type="button"
            tabIndex={-1}
            aria-hidden
            onClick={() => nudge(1)}
            className="absolute right-1 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink shadow-sm ring-1 ring-line"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </header>
  );
}
