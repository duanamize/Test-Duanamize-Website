import type { Metadata } from "next";
import { content, OG } from "@/lib/content";
import LegalPage from "@/components/sections/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Duanamize Global Services collects, uses and protects personal information.",
  alternates: { canonical: "/privacy-policy/" },
  openGraph: { images: OG, url: "/privacy-policy/" },
};

export default function Page() {
  return <LegalPage doc={content.legal.privacy} crumb="Privacy policy" />;
}
