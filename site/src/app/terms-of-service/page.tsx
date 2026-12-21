import type { Metadata } from "next";
import { content, OG } from "@/lib/content";
import LegalPage from "@/components/sections/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms governing services provided by Duanamize Global Services.",
  alternates: { canonical: "/terms-of-service/" },
  openGraph: { images: OG, url: "/terms-of-service/" },
};

export default function Page() {
  return <LegalPage doc={content.legal.terms} crumb="Terms of service" />;
}
