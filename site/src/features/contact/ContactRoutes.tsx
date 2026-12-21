import { CalendarDays, Mail, Phone } from "lucide-react";

type Route = { kind: string; title: string; body: string; action: string; note: string };

const icons = { booking: CalendarDays, email: Mail, phone: Phone } as const;

export default function ContactRoutes({
  routes,
  email,
  phoneHref,
  bookingUrl,
  whatsapp,
}: {
  routes: Route[];
  email: string;
  phoneHref: string;
  bookingUrl: string | null;
  whatsapp: { enabled: boolean; number: string };
}) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {routes.map((r) => {
        const Icon = icons[r.kind as keyof typeof icons] ?? Mail;
        const btn =
          "mt-4 inline-flex min-h-11 items-center justify-center rounded-full border-2 border-ink px-5 text-center font-semibold text-ink hover:bg-ink hover:text-white";
        let action: React.ReactNode = null;
        if (r.kind === "email")
          action = (
            <a href={`mailto:${email}`} data-track="email_click" className={btn}>
              {r.action}
            </a>
          );
        if (r.kind === "phone")
          action = (
            <a href={phoneHref} data-track="phone_click" className={btn}>
              {r.action}
            </a>
          );
        // With a booking URL (Cal.com, Calendly) set in site.booking.url, link to it; otherwise go to the form.
        if (r.kind === "booking")
          action = bookingUrl ? (
            <a href={bookingUrl} target="_blank" rel="noopener noreferrer" data-track="booking_click" className={btn}>
              {r.action}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : (
            <a href="#enquiry" data-track="booking_click" className={btn}>
              {r.action}
            </a>
          );
        return (
          <li key={r.kind} className={`card flex flex-col p-5 ${r.kind === "booking" ? "sm:col-span-2" : ""}`}>
            <Icon aria-hidden className="h-6 w-6 text-navy" strokeWidth={1.75} />
            <h3 className="mt-3 font-semibold text-ink">{r.title}</h3>
            <p className="mt-1 flex-1 text-sm">{r.body}</p>
            <p className="mt-2 text-sm font-semibold text-navy">{r.note}</p>
            {action}
          </li>
        );
      })}
      {whatsapp.enabled && (
        <li className="card flex flex-col p-5 sm:col-span-2">
          <h3 className="font-semibold text-ink">Message us on WhatsApp</h3>
          <a
            href={`https://wa.me/${whatsapp.number}`}
            target="_blank"
            rel="noopener noreferrer"
            data-track="whatsapp_click"
            className="mt-3 inline-flex min-h-11 w-fit items-center rounded-full bg-success px-5 font-semibold text-white hover:bg-success-strong"
          >
            Open WhatsApp<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
      )}
    </ul>
  );
}
