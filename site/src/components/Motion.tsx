"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Site-wide motion, added progressively:
 * - scroll reveal for top-level blocks and staggered grid items
 * - count-up for stat values marked data-countup
 * Without JavaScript, or with reduced motion, everything is shown as is.
 */
const BLOCKS = "main section .container-site > *, main article.container-site > *";
const ITEMS =
  "main ul.grid > li, main ol.grid > li, main dl.grid > div, main ol.space-y-6 > li, main ol.space-y-10 > li";

export default function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scenes = document.querySelectorAll<HTMLElement>("[data-animate]");
    if (reduce || !("IntersectionObserver" in window)) {
      root.classList.remove("motion");
      scenes.forEach((el) => el.setAttribute("data-inview", ""));
      return;
    }
    root.classList.add("motion");
    // Illustrated scenes play their animation once, when they first come into view
    const sceneIo = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.setAttribute("data-inview", "");
          sceneIo.unobserve(e.target);
        }
      },
      { threshold: 0.3 },
    );
    scenes.forEach((el) => sceneIo.observe(el));

    // What is on screen already has its entrance (CSS hero animation on load, page transition on navigation),
    // so only content below the fold is revealed on scroll. Hiding visible content here would make it flash.
    const below = (el: Element) => el.getBoundingClientRect().top > window.innerHeight * 0.92;

    const done = (el: HTMLElement) => {
      el.classList.remove("rv", "rv-in");
      el.style.removeProperty("--rv-delay");
    };
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          io.unobserve(el);
          el.classList.add("rv-in");
          // Hand control back to the element's own transitions (card hover etc.) once revealed
          el.addEventListener("transitionend", () => done(el), { once: true });
          setTimeout(() => done(el), 1400);
          if (el.dataset.countup !== undefined) countUp(el);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    const seen = new Set<Element>();
    document.querySelectorAll<HTMLElement>(BLOCKS).forEach((el) => {
      if (seen.has(el) || !below(el)) return;
      seen.add(el);
      el.classList.add("rv");
      io.observe(el);
    });
    document.querySelectorAll<HTMLElement>(ITEMS).forEach((el) => {
      if (seen.has(el) || !below(el)) return;
      seen.add(el);
      const i = Array.prototype.indexOf.call(el.parentElement?.children ?? [], el);
      el.style.setProperty("--rv-delay", `${Math.min(i, 6) * 70}ms`);
      el.classList.add("rv");
      io.observe(el);
    });
    document.querySelectorAll<HTMLElement>("[data-countup]").forEach((el) => {
      if (!seen.has(el)) io.observe(el);
    });

    return () => {
      io.disconnect();
      sceneIo.disconnect();
    };
  }, [pathname]);

  return null;
}

/** Animate the first number in an element's text from 0, keeping prefix, suffix, commas and decimals. */
function countUp(el: HTMLElement) {
  const final = el.dataset.final ?? el.textContent ?? "";
  el.dataset.final = final;
  const m = final.match(/\d[\d,]*(?:\.\d+)?/);
  if (!m || m.index === undefined) return;
  const raw = m[0];
  const target = parseFloat(raw.replace(/,/g, ""));
  const decimals = raw.includes(".") ? raw.split(".")[1].length : 0;
  const pre = final.slice(0, m.index);
  const post = final.slice(m.index + raw.length);
  const fmt = (n: number) =>
    raw.includes(",")
      ? n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
      : n.toFixed(decimals);
  el.setAttribute("aria-label", final);
  const start = performance.now();
  const dur = 1300;
  const tick = (t: number) => {
    const p = Math.min(1, (t - start) / dur);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = pre + fmt(target * eased) + post;
    if (p < 1) requestAnimationFrame(tick);
    else {
      el.textContent = final;
      el.removeAttribute("aria-label");
    }
  };
  requestAnimationFrame(tick);
}
