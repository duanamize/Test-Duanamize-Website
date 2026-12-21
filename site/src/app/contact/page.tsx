import type { Metadata } from "next";
import { MapPin } from "lucide-react";
import { content, OG } from "@/lib/content";
import { PageHero } from "@/components/sections/blocks";
import ContactForm from "@/features/contact/ContactForm";
import ContactRoutes from "@/features/contact/ContactRoutes";
import { ContentNeeded } from "@/components/ui";

const { contact, site } = content;

export const metadata: Metadata = {
  title: "Contact: Book a Discovery Conversation",
  description: contact.lead,
  alternates: { canonical: "/contact/" },
  openGraph: { images: OG, url: "/contact/" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get in touch"
        title={contact.title}
        lead={contact.lead}
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />
      <section className="section-y">
        <div className="container-site grid gap-12 lg:grid-cols-[1.25fr_1fr] xl:gap-16">
          <div id="enquiry" className="scroll-mt-28">
            <h2 className="text-h2">{contact.formTitle}</h2>
            <p className="mt-2">{contact.formLead}</p>
            <div className="mt-8">
              <ContactForm
                serviceLines={contact.serviceLines}
                placeholders={contact.placeholders}
                consentText={contact.consentText}
                successText={contact.success}
                errorText={contact.error}
              />
            </div>
          </div>
          <aside aria-label="What happens next and other ways to reach us" className="space-y-10">
            <div className="rounded-[var(--radius-card)] bg-green-tint p-6 md:p-8">
              <h2 className="text-h3">{contact.nextTitle}</h2>
              <ol className="mt-5 space-y-4">
                {contact.nextSteps.map((step, i) => (
                  <li key={step} className="flex gap-4">
                    <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-navy font-display font-bold text-white">
                      {i + 1}
                    </span>
                    <p className="pt-1.5 font-medium text-ink">{step}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h2 className="text-h3">Other ways to reach us</h2>
              <div className="mt-5">
                <ContactRoutes
                  routes={contact.routes}
                  email={site.contact.email}
                  phoneHref={site.contact.phoneHref}
                  bookingUrl={site.booking.url}
                  whatsapp={site.whatsapp}
                />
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
                  <a
                    href={`mailto:${site.contact.email}`}
                    data-track="email_click"
                    className="mt-1 block break-all font-semibold text-action hover:underline"
                  >
                    {site.contact.email}
                  </a>
                  <a
                    href={site.contact.phoneHref}
                    data-track="phone_click"
                    className="inline-flex min-h-10 items-center font-semibold text-action hover:underline"
                  >
                    {site.contact.phone}
                  </a>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
