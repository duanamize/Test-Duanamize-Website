"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { track } from "@/features/consent/consent";

const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "";
const CRM_WEBHOOK = process.env.NEXT_PUBLIC_CRM_WEBHOOK_URL || "";

type Errors = Partial<Record<"fullName" | "email" | "serviceLine" | "description" | "consent", string>>;

export default function ContactForm({
  serviceLines,
  placeholders,
  consentText,
  successText,
  errorText,
}: {
  serviceLines: string[];
  placeholders: Record<string, string>;
  consentText: string;
  successText: string;
  errorText: string;
}) {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  const validate = (fd: FormData): Errors => {
    const e: Errors = {};
    const name = String(fd.get("fullName") || "").trim();
    const email = String(fd.get("email") || "").trim();
    if (name.length < 2) e.fullName = "Enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))
      e.email = "Enter a valid work email, for example name@company.com.";
    if (!fd.get("serviceLine")) e.serviceLine = "Choose a service line, or Not sure yet.";
    if (String(fd.get("description") || "").trim().length < 20)
      e.description = "Tell us about the process in at least 20 characters.";
    if (!fd.get("consent")) e.consent = "Please confirm you agree so we can reply to you.";
    return e;
  };

  const onSubmit = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const form = ev.currentTarget;
    const fd = new FormData(form);
    const e = validate(fd);
    setErrors(e);
    if (Object.keys(e).length) {
      const first = Object.keys(e)[0];
      (form.querySelector(`[name="${first}"]`) as HTMLElement | null)?.focus();
      return;
    }
    if (fd.get("botcheck")) {
      setStatus("sent");
      return;
    } // honeypot: silently drop bots
    setStatus("sending");
    const payload = {
      fullName: String(fd.get("fullName")).trim(),
      email: String(fd.get("email")).trim(),
      company: String(fd.get("company") || "").trim(),
      serviceLine: String(fd.get("serviceLine") || ""),
      description: String(fd.get("description")).trim(),
      timeline: String(fd.get("timeline") || "").trim(),
      page: typeof window !== "undefined" ? window.location.pathname : "",
    };
    try {
      if (!WEB3FORMS_KEY)
        throw new Error("NEXT_PUBLIC_WEB3FORMS_KEY is not set: add it to .env.production and rebuild");
      // Plain multipart form post (no custom headers) = a CORS "simple request", no preflight needed
      const body = new FormData();
      body.append("access_key", WEB3FORMS_KEY);
      body.append("subject", `New enquiry from ${payload.fullName}: ${payload.serviceLine}`);
      body.append("from_name", "Duanamize website");
      body.append("replyto", payload.email);
      body.append("name", payload.fullName);
      body.append("email", payload.email);
      body.append("message", payload.description);
      body.append("Company", payload.company || "-");
      body.append("Service line", payload.serviceLine);
      body.append("Timeline", payload.timeline || "-");
      body.append("Page", payload.page);
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === false) throw new Error(data.message || `Web3Forms HTTP ${res.status}`);
      if (CRM_WEBHOOK) {
        // Optional CRM hook (Zoho Flow / HubSpot workflow webhook). Failures never block the user.
        fetch(CRM_WEBHOOK, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ source: "duanamize.org", ...payload }),
          keepalive: true,
        }).catch(() => {});
      }
      track("generate_lead", { form: "project_enquiry", service_line: payload.serviceLine });
      setStatus("sent");
      form.reset();
    } catch (err) {
      // Visible in the browser console (F12) to help diagnose delivery problems
      console.error("Enquiry not sent:", err);
      setStatus("failed");
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  };

  const field =
    "mt-1.5 block w-full rounded-lg border border-line-strong bg-white px-3.5 py-3 text-base text-ink placeholder:text-muted/80 focus:border-action focus:outline-none focus:ring-2 focus:ring-action/30 aria-[invalid=true]:border-error";
  const label = "block text-sm font-semibold text-ink";
  const err = (k: keyof Errors) =>
    errors[k] && (
      <p id={`${k}-error`} className="mt-1.5 text-sm font-medium text-error">
        {errors[k]}
      </p>
    );
  const a11y = (k: keyof Errors) => ({
    "aria-invalid": !!errors[k],
    "aria-describedby": errors[k] ? `${k}-error` : undefined,
  });

  if (status === "sent") {
    return (
      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        className="anim-fade-up rounded-[var(--radius-card)] border-2 border-success bg-green-tint p-6 outline-none"
      >
        <p className="text-lg font-semibold text-ink">{successText}</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-4 min-h-11 font-semibold text-action underline underline-offset-4"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-5" aria-describedby="form-note">
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className={label}>
            Full name{" "}
            <span aria-hidden className="text-error">
              *
            </span>
          </label>
          <input
            id="fullName"
            name="fullName"
            autoComplete="name"
            required
            placeholder={placeholders.fullName}
            className={field}
            {...a11y("fullName")}
          />
          {err("fullName")}
        </div>
        <div>
          <label htmlFor="email" className={label}>
            Work email{" "}
            <span aria-hidden className="text-error">
              *
            </span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            placeholder={placeholders.email}
            className={field}
            {...a11y("email")}
          />
          {err("email")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="company" className={label}>
            Company
          </label>
          <input
            id="company"
            name="company"
            autoComplete="organization"
            placeholder={placeholders.company}
            className={field}
          />
        </div>
      </div>

      <fieldset aria-describedby={errors.serviceLine ? "serviceLine-error" : undefined}>
        <legend className={label}>
          Service line{" "}
          <span aria-hidden className="text-error">
            *
          </span>
        </legend>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {serviceLines.map((t) => (
            <label
              key={t}
              className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border border-line px-3 py-2 hover:border-action has-[:checked]:border-action has-[:checked]:bg-blue-tint"
            >
              <input
                type="radio"
                name="serviceLine"
                value={t}
                required
                className="h-5 w-5 flex-none accent-[#1a6fa8]"
              />
              <span className="text-sm text-ink">{t}</span>
            </label>
          ))}
        </div>
        {err("serviceLine")}
      </fieldset>

      <div>
        <label htmlFor="description" className={label}>
          Message{" "}
          <span aria-hidden className="text-error">
            *
          </span>
        </label>
        <textarea
          id="description"
          name="description"
          rows={5}
          required
          placeholder={placeholders.description}
          className={field}
          {...a11y("description")}
        />
        {err("description")}
      </div>

      <div className="sm:max-w-xs">
        <label htmlFor="timeline" className={label}>
          Timeline <span className="font-normal text-muted">(optional)</span>
        </label>
        <input id="timeline" name="timeline" placeholder={placeholders.timeline} className={field} />
      </div>

      <div>
        <label className="flex cursor-pointer items-start gap-3 text-sm">
          <input
            type="checkbox"
            name="consent"
            value="yes"
            className="mt-0.5 h-5 w-5 flex-none accent-[#1a6fa8]"
            {...a11y("consent")}
          />
          <span>
            I agree that Duanamize may contact me about this enquiry, as set out in the{" "}
            <Link href="/privacy-policy/" className="font-semibold text-action underline">
              Privacy Policy
            </Link>{" "}
            and{" "}
            <Link href="/terms-of-service/" className="font-semibold text-action underline">
              Terms of Service
            </Link>
            .{" "}
            <span aria-hidden className="text-error">
              *
            </span>
          </span>
        </label>
        {err("consent")}
      </div>

      <p id="form-note" className="text-sm text-muted">
        {consentText}
      </p>

      {status === "failed" && (
        <div
          ref={statusRef}
          tabIndex={-1}
          role="alert"
          className="anim-fade-up rounded-lg border-2 border-error bg-[#fef3f2] p-4 text-sm font-medium text-error outline-none"
        >
          {errorText}
        </div>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-action px-6 font-semibold text-white hover:bg-navy disabled:cursor-wait disabled:opacity-70 sm:w-auto"
      >
        {status === "sending" ? "Sending..." : "Send"}
      </button>
    </form>
  );
}
