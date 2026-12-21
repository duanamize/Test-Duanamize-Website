import Link from "next/link";
import { ArrowRight, type LucideIcon } from "lucide-react";
import { imageSet, isGap } from "@/lib/content";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "onDark" | "light";

const variants: Record<Variant, string> = {
  primary: "bg-action text-white hover:bg-navy border-2 border-action hover:border-navy",
  secondary: "bg-transparent text-ink border-2 border-ink hover:bg-ink hover:text-white",
  onDark: "bg-transparent text-white border-2 border-white hover:bg-white hover:text-ink",
  light: "bg-white text-ink border-2 border-white hover:bg-green hover:border-green",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
  track,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  track?: string;
}) {
  const external = /^(https?:|mailto:|tel:)/.test(href);
  const cls = `btn-motion inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-base font-semibold ${variants[variant]} ${className}`;
  if (external) {
    return (
      <a href={href} className={cls} data-track={track}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} data-track={track}>
      {children}
    </Link>
  );
}

export function ArrowLink({
  href,
  children,
  className = "",
  onDark = false,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  onDark?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex min-h-11 items-center gap-1.5 font-semibold ${onDark ? "text-green" : "text-action"} hover:underline underline-offset-4 ${className}`}
    >
      {children}
      <ArrowRight aria-hidden className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
    </Link>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  body,
  align = "left",
  as: As = "h2",
  id,
  onDark = false,
}: {
  eyebrow?: string;
  title: string;
  body?: string | null;
  align?: "left" | "center";
  as?: "h1" | "h2";
  id?: string;
  onDark?: boolean;
}) {
  return (
    <div className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className={`eyebrow mb-3 ${onDark ? "!text-green" : ""}`}>{eyebrow}</p>}
      <As id={id} className={`${As === "h1" ? "text-display" : "text-h2"} ${onDark ? "!text-white" : ""}`}>
        {title}
      </As>
      {body && <p className={`text-lead mt-4 ${onDark ? "text-white/85" : "text-body"}`}>{body}</p>}
    </div>
  );
}

export function Picture({
  src,
  alt,
  sizes = "100vw",
  priority = false,
  className = "",
  imgClassName = "",
}: {
  src: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
}) {
  const set = imageSet(src);
  if (!set) return null;
  return (
    <picture className={className}>
      <source type="image/webp" srcSet={set.srcSet} sizes={sizes} />
      <img
        src={set.fallback}
        alt={alt}
        width={set.width}
        height={set.height}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : "auto"}
        className={imgClassName}
      />
    </picture>
  );
}

const SHOW_GAPS = process.env.NEXT_PUBLIC_SHOW_GAPS === "true";

/** Visible only in preview builds (NEXT_PUBLIC_SHOW_GAPS=true). Production hides unfilled gaps. */
export function ContentNeeded({ text }: { text: string }) {
  if (!SHOW_GAPS || !isGap(text)) return null;
  return (
    <p
      role="note"
      className="my-4 rounded-lg border-2 border-dashed border-warning bg-warning-tint p-4 text-sm font-medium text-warning-ink"
    >
      {text}
    </p>
  );
}

export function Tags({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((t) => (
        <li key={t} className="tag">
          {t}
        </li>
      ))}
    </ul>
  );
}

export type Tone = "navy" | "blue" | "green" | "amber" | "red" | "orange" | "purple" | "teal" | "onDark";

export const toneText: Record<Tone, string> = {
  navy: "text-navy",
  blue: "text-tone-blue",
  green: "text-success",
  amber: "text-tone-amber",
  red: "text-tone-red",
  orange: "text-tone-orange",
  purple: "text-tone-purple",
  teal: "text-tone-teal",
  onDark: "text-green",
};
export const toneDot: Record<Tone, string> = {
  navy: "bg-navy",
  blue: "bg-tone-blue",
  green: "bg-success",
  amber: "bg-tone-amber-solid",
  red: "bg-tone-red-solid",
  orange: "bg-tone-orange-solid",
  purple: "bg-tone-purple-solid",
  teal: "bg-tone-teal-solid",
  onDark: "bg-green",
};

/** List with a content-specific symbol (Lucide icon) or a coloured dot. Replaces generic tick marks. */
export function IconList({
  items,
  icon: Icon,
  tone = "navy",
  dot = false,
  className = "",
}: {
  items: string[];
  icon?: LucideIcon;
  tone?: Tone;
  dot?: boolean;
  className?: string;
}) {
  return (
    <ul className={`space-y-2.5 ${className}`}>
      {items.map((t) => (
        <li key={t} className="flex gap-3">
          {dot || !Icon ? (
            <span aria-hidden className={`mt-[0.55em] h-2.5 w-2.5 flex-none rounded-full ${toneDot[tone]}`} />
          ) : (
            <Icon
              aria-hidden
              className={`mt-[0.15em] h-[1.15em] w-[1.15em] flex-none ${toneText[tone]}`}
              strokeWidth={2}
            />
          )}
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
