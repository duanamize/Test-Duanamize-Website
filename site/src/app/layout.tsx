import type { Metadata, Viewport } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ConsentManager from "@/features/consent/ConsentManager";
import Motion from "@/components/layout/Motion";
import { ViewTransition } from "react";
import ScrollButtons from "@/components/layout/ScrollButtons";
import { JsonLd } from "@/components/ui";
import { content, SITE_URL } from "@/lib/content";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
  weight: ["600", "700"],
});

const { site } = content;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${site.name} | Process-first AI consulting`, template: `%s | ${site.name}` },
  description: site.description ?? undefined,
  applicationName: site.name,
  authors: [{ name: site.name }],
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_IN",
    images: [{ url: "/images/og-image.png", width: 1200, height: 630, alt: site.name }],
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0F2A44",
};

const orgLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  legalName: site.legalName,
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo.png`,
  email: site.contact.email,
  telephone: site.contact.phone.replace(/\s/g, ""),
  address: {
    "@type": "PostalAddress",
    addressLocality: "Chennai",
    postalCode: "600073",
    addressRegion: "Tamil Nadu",
    addressCountry: "IN",
    streetAddress: "Sembakkam",
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "sales",
      email: site.contact.email,
      telephone: site.contact.phone.replace(/\s/g, ""),
      areaServed: "Worldwide",
      availableLanguage: ["English"],
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const navServices = content.services.map((s) => ({ slug: s.slug, title: s.navTitle, short: s.short }));
  return (
    <html lang="en-IN" suppressHydrationWarning className={`${inter.variable} ${montserrat.variable}`}>
      <head>
        {/* Before first paint: mark that scripted motion is available, so scenes can wait for scroll without a flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("motion")}catch(e){}`,
          }}
        />
      </head>
      <body className="flex min-h-dvh flex-col antialiased">
        <JsonLd data={orgLd} />
        <Header services={navServices} logo={{ src: site.logo.src, alt: site.logo.alt }} cta={site.primaryCta} />
        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          {/* Page transition on every client navigation (React ViewTransition; ignored by browsers without support) */}
          <ViewTransition default="page">{children}</ViewTransition>
        </main>
        <Footer />
        <ScrollButtons />
        <ConsentManager />
        <Motion />
      </body>
    </html>
  );
}
