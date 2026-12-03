"use client";

// The page's own enquiry form. It posts to the site's existing /api/contact
// endpoint (same fields the main contact form sends), and carries the website
// package the visitor picked further up the page.

import { useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { packages } from "../data";
import { usePackage } from "./package";

type Fields = {
  name: string;
  company: string;
  email: string;
  phone: string;
  message: string;
};
type Errors = Partial<Record<keyof Fields, string>>;

const EMPTY: Fields = { name: "", company: "", email: "", phone: "", message: "" };

// Same rules as app/api/contact/route.ts, so the server never rejects what
// the form accepted.
function validate(f: Fields): Errors {
  const e: Errors = {};
  if (!f.name.trim()) e.name = "Enter your name";
  if (!f.company.trim()) e.company = "Enter your restaurant's name";
  if (!f.email.trim()) e.email = "Enter your email address";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = "Enter a valid email address";
  if (!f.phone.trim()) e.phone = "Enter your phone number";
  else if (!/^\+?[\d\s\-()]+$/.test(f.phone)) e.phone = "Use digits, spaces, + and - only";
  if (!f.message.trim()) e.message = "Tell us a little about your restaurant";
  else if (f.message.trim().length < 10) e.message = "Write at least 10 characters";
  return e;
}

const ORDER: (keyof Fields)[] = ["name", "company", "email", "phone", "message"];

export function EnquiryForm() {
  const { pkg, setPkg } = usePackage();
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [failure, setFailure] = useState<string | null>(null);
  const form = useRef<HTMLFormElement>(null);

  const set = (key: keyof Fields, value: string) => {
    setFields((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const found = validate(fields);
    setErrors(found);
    const first = ORDER.find((k) => found[k]);
    if (first) {
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus("sending");
    setFailure(null);
    const chosen = packages.find((p) => p.id === pkg)?.name ?? "not sure yet";
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...fields,
          subject: `Restaurant website (${chosen})`,
          recaptchaToken: "",
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.success) {
        setFailure(
          data?.message ??
            "The enquiry was not sent. Try again, or email us using the address on this page.",
        );
        setStatus("idle");
        return;
      }
      setStatus("sent");
      setFields(EMPTY);
    } catch {
      setFailure("The enquiry was not sent. Check your connection and try again.");
      setStatus("idle");
    }
  };

  if (status === "sent") {
    return (
      <div className="rst-form rst-form--sent" role="status">
        <span className="rst-form__tick" aria-hidden="true">
          <Check size={26} strokeWidth={2} />
        </span>
        <h3 className="rst-display rst-form__title">Enquiry sent</h3>
        <p>
          Thank you. We reply within 24 hours, to the email address you gave us.
        </p>
        <button type="button" className="rst-form__again" onClick={() => setStatus("idle")}>
          Send another enquiry
        </button>
      </div>
    );
  }

  const input = (
    key: keyof Fields,
    label: string,
    type: string,
    autoComplete: string,
    inputMode?: "tel" | "email",
  ) => (
    <div className={`rst-field${errors[key] ? " is-bad" : ""}`}>
      <label htmlFor={`rst-f-${key}`}>{label}</label>
      <input
        id={`rst-f-${key}`}
        name={key}
        type={type}
        inputMode={inputMode}
        autoComplete={autoComplete}
        value={fields[key]}
        onChange={(e) => set(key, e.target.value)}
        aria-invalid={errors[key] ? true : undefined}
        aria-describedby={errors[key] ? `rst-e-${key}` : undefined}
      />
      {errors[key] && (
        <p id={`rst-e-${key}`} className="rst-field__err">
          {errors[key]}
        </p>
      )}
    </div>
  );

  return (
    <form ref={form} className="rst-form" onSubmit={submit} noValidate>
      <h3 className="rst-display rst-form__title">Start your website</h3>

      <div className="rst-form__row">
        {input("name", "Your name", "text", "name")}
        {input("company", "Restaurant name", "text", "organization")}
      </div>
      <div className="rst-form__row">
        {input("email", "Email", "email", "email", "email")}
        {input("phone", "Phone", "tel", "tel", "tel")}
      </div>

      <fieldset className="rst-form__pick">
        <legend>Which website do you need?</legend>
        <div className="rst-form__opts">
          {packages.map((p) => (
            <button
              key={p.id}
              type="button"
              className="rst-opt"
              aria-pressed={pkg === p.id}
              onClick={() => setPkg(p.id)}
            >
              {p.name}
            </button>
          ))}
          <button
            type="button"
            className="rst-opt"
            aria-pressed={pkg === null}
            onClick={() => setPkg(null)}
          >
            Not sure yet
          </button>
        </div>
      </fieldset>

      <div className={`rst-field${errors.message ? " is-bad" : ""}`}>
        <label htmlFor="rst-f-message">About your restaurant</label>
        <textarea
          id="rst-f-message"
          name="message"
          rows={4}
          placeholder="Where you are, what you serve, and what the website should do."
          value={fields.message}
          onChange={(e) => set("message", e.target.value)}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "rst-e-message" : undefined}
        />
        {errors.message && (
          <p id="rst-e-message" className="rst-field__err">
            {errors.message}
          </p>
        )}
      </div>

      {failure && (
        <p className="rst-form__fail" role="alert">
          {failure}
        </p>
      )}

      <button type="submit" className="rst-btn rst-btn--solid" disabled={status === "sending"}>
        <span className="rst-btn__label">
          {status === "sending" ? "Sending" : "Send my enquiry"}
        </span>
        <span className="rst-btn__icon" aria-hidden="true">
          <ArrowUpRight size={18} strokeWidth={1.75} />
        </span>
      </button>
    </form>
  );
}
