import type { Metadata } from "next";
import { MapPin, ShieldCheck } from "lucide-react";
import { content, OG } from "@/lib/content";
import { PageHero } from "@/components/blocks";
import ContactForm from "@/components/ContactForm";
import ContactRoutes from "@/components/ContactRoutes";
import { ContentNeeded } from "@/components/ui";

const { contact, site } = content;

export const metadata: Metadata = {
  title: "Contact Us: Book a Free Consultation",
  description: "Tell us about your project. Duanamize responds within 2 hours during business hours and sends a proposal within 24 hours. Chennai, India.",
  alternates: { canonical: "/contact/" },
  openGraph: { images: OG, url: "/contact/" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Get in touch" title="Ready to Transform Your Business?" lead={contact.lead} crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
      <section className="section-y">
        <div className="container-site grid gap-12 lg:grid-cols-[1.25fr_1fr] xl:gap-16">
          <div id="enquiry">
            <h2 className="text-h2">{contact.formTitle}</h2>
            <p className="mt-2">{contact.formLead}</p>
            <div className="mt-8">
              <ContactForm
                projectTypes={contact.projectTypes}
                placeholders={contact.placeholders}
                consentText={contact.consentText}
                successText={contact.success}
                errorText={contact.error}
              />
            </div>
          </div>
          <aside aria-label="Other ways to reach us" className="space-y-10">
            <div>
              <h2 className="text-h3">Contact methods</h2>
              <div className="mt-5">
                <ContactRoutes routes={contact.routes} email={site.contact.email} phoneHref={site.contact.phoneHref} bookingUrl={site.booking.url} whatsapp={site.whatsapp} />
              </div>
              <ContentNeeded text={site.booking.note} />
            </div>
            <div>
              <h2 className="text-h3">{contact.officesTitle}</h2>
              <div className="card mt-5 flex gap-4 p-5">
                <MapPin aria-hidden className="h-6 w-6 flex-none text-navy" />
                <div>
                  <h3 className="font-semibold text-ink">{site.contact.office.country}</h3>
                  <p>{site.contact.office.address}</p>
                  <p className="text-sm text-muted">{site.contact.office.timezone}</p>
                  <a href={site.contact.phoneHref} data-track="phone_click" className="mt-1 inline-flex min-h-10 items-center font-semibold text-action hover:underline">{site.contact.phone}</a>
                </div>
              </div>
            </div>
            <div className="rounded-[var(--radius-card)] bg-green-tint p-6">
              <ShieldCheck aria-hidden className="h-7 w-7 text-navy" />
              <h2 className="mt-3 text-lg font-semibold">{contact.guarantee.title}</h2>
              <p className="mt-2">{contact.guarantee.body}</p>
              <p className="mt-3 font-display text-2xl font-bold text-navy">{contact.guarantee.stat}</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
