import type { Metadata } from "next";
import Link from "next/link";
import { content } from "@/lib/content";
import { ButtonLink } from "@/components/ui";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  const nf = content.notFound;
  return (
    <section className="container-site max-w-3xl py-20 md:py-28">
      <p className="eyebrow">Error 404</p>
      <h1 className="text-display mt-3">{nf.title}</h1>
      <p className="text-lead mt-5">{nf.body}</p>
      <ul className="mt-6 space-y-1">
        {nf.links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="inline-flex min-h-11 items-center font-semibold text-action underline underline-offset-4"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
      <ButtonLink href="/" className="mt-8">
        Back to the homepage
      </ButtonLink>
    </section>
  );
}
