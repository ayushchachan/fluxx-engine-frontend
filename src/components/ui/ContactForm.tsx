"use client";

import { useState, useTransition } from "react";
import { Send, CheckCircle, AlertCircle, Loader2 } from "lucide-react";

/* ============================================================
   Contact form field definitions
   ============================================================ */
interface FormState {
  name: string;
  email: string;
  organization: string;
  phone: string;
  service: string;
  message: string;
}

const initialState: FormState = {
  name: "",
  email: "",
  organization: "",
  phone: "",
  service: "",
  message: "",
};

const serviceOptions = [
  "Custom Software Development",
  "Enterprise Web Application",
  "Software Maintenance & AMC",
  "Legacy System Modernization",
  "Technical Consulting",
  "Long-term Technical Support",
  "Other",
];

type SubmitStatus = "idle" | "success" | "error";

/* ============================================================
   ContactForm Component
   ============================================================ */
export default function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [isPending, startTransition] = useTransition();

  /* Simple client-side validation */
  function validate(): boolean {
    const newErrors: Partial<FormState> = {};
    if (!form.name.trim()) newErrors.name = "Full name is required.";
    if (!form.email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!form.message.trim()) newErrors.message = "Message is required.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    /* Clear field error on change */
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!validate()) return;

    startTransition(async () => {
      try {
        const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
        
        if (!accessKey || accessKey === "your_access_key_here") {
          console.error("Web3Forms Error: Access Key is missing in .env.local. Please restart your server after adding it.");
          setStatus("error");
          return;
        }

        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: accessKey,
            subject: `New Lead: ${form.service || "General Inquiry"} - ${form.name}`,
            from_name: form.name,
            ...form,
          }),
        });

        const result = await response.json();

        if (result.success) {
          console.log("Form successfully submitted:", result);
          setStatus("success");
          setForm(initialState);
        } else {
          console.error("Web3Forms API Error:", result);
          setStatus("error");
        }
      } catch (err) {
        console.error("Fetch Error:", err);
        setStatus("error");
      }
    });
  }

  /* Shared input class builder */
  const inputClass = (fieldName: keyof FormState) =>
    `w-full px-3.5 py-2.5 rounded-lg border text-sm text-slate-900 bg-white placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
      errors[fieldName]
        ? "border-red-400 focus:ring-red-500"
        : "border-slate-300 hover:border-slate-400"
    }`;

  /* Success state */
  if (status === "success") {
    return (
      <div
        role="alert"
        aria-live="polite"
        className="flex flex-col items-center text-center py-16 px-6 bg-green-50 rounded-xl border border-green-100"
      >
        <CheckCircle
          size={48}
          className="text-green-500 mb-4"
          aria-hidden="true"
        />
        <h3 className="text-xl font-semibold text-slate-900 mb-2">
          Message sent!
        </h3>
        <p className="text-slate-600 mb-6 max-w-sm text-sm">
          Thank you for reaching out. Our team will get back to you within one
          business day.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="px-5 py-2.5 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-700 transition-colors"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      id="contact-form"
      noValidate
      onSubmit={handleSubmit}
      aria-label="Contact form"
      className="flex flex-col gap-5"
    >
      {/* Error alert */}
      {status === "error" && (
        <div
          role="alert"
          className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-lg"
        >
          <AlertCircle
            size={18}
            className="text-red-500 shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <p className="text-sm text-red-700">
            Something went wrong. Please try again or email us directly at{" "}
            <a
              href="mailto:fluxxengine@gmail.com"
              className="underline"
            >
              fluxxengine@gmail.com
            </a>
            .
          </p>
        </div>
      )}

      {/* Name & Email row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-medium text-slate-700 mb-1.5"
          >
            Full name <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            name="name"
            autoComplete="name"
            required
            aria-required="true"
            aria-describedby={errors.name ? "name-error" : undefined}
            aria-invalid={!!errors.name}
            value={form.name}
            onChange={handleChange}
            placeholder="John Smith"
            className={inputClass("name")}
          />
          {errors.name && (
            <p id="name-error" role="alert" className="mt-1.5 text-xs text-red-600">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-medium text-slate-700 mb-1.5"
          >
            Email address <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            name="email"
            autoComplete="email"
            required
            aria-required="true"
            aria-describedby={errors.email ? "email-error" : undefined}
            aria-invalid={!!errors.email}
            value={form.email}
            onChange={handleChange}
            placeholder="john@organization.gov"
            className={inputClass("email")}
          />
          {errors.email && (
            <p id="email-error" role="alert" className="mt-1.5 text-xs text-red-600">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      {/* Organization & Phone row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-organization"
            className="block text-sm font-medium text-slate-700 mb-1.5"
          >
            Organization / Department
          </label>
          <input
            id="contact-organization"
            type="text"
            name="organization"
            autoComplete="organization"
            value={form.organization}
            onChange={handleChange}
            placeholder="Ministry of Finance"
            className={inputClass("organization")}
          />
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="block text-sm font-medium text-slate-700 mb-1.5"
          >
            Phone number
          </label>
          <input
            id="contact-phone"
            type="tel"
            name="phone"
            autoComplete="tel"
            value={form.phone}
            onChange={handleChange}
            placeholder="+91 98765 43210"
            className={inputClass("phone")}
          />
        </div>
      </div>

      {/* Service selection */}
      <div>
        <label
          htmlFor="contact-service"
          className="block text-sm font-medium text-slate-700 mb-1.5"
        >
          Service of interest
        </label>
        <select
          id="contact-service"
          name="service"
          value={form.service}
          onChange={handleChange}
          className={`${inputClass("service")} cursor-pointer`}
        >
          <option value="" disabled>
            Select a service…
          </option>
          {serviceOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      {/* Message */}
      <div>
        <label
          htmlFor="contact-message"
          className="block text-sm font-medium text-slate-700 mb-1.5"
        >
          Message <span className="text-red-500" aria-hidden="true">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          aria-required="true"
          aria-describedby={errors.message ? "message-error" : undefined}
          aria-invalid={!!errors.message}
          value={form.message}
          onChange={handleChange}
          placeholder="Briefly describe your project or requirement…"
          className={`${inputClass("message")} resize-none`}
        />
        {errors.message && (
          <p id="message-error" role="alert" className="mt-1.5 text-xs text-red-600">
            {errors.message}
          </p>
        )}
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={isPending}
        aria-busy={isPending}
        className="flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
      >
        {isPending ? (
          <>
            <Loader2 size={16} className="animate-spin" aria-hidden="true" />
            Sending…
          </>
        ) : (
          <>
            <Send size={16} aria-hidden="true" />
            Send message
          </>
        )}
      </button>

      <p className="text-xs text-slate-500">
        Fields marked with <span className="text-red-500" aria-hidden="true">*</span> are required.
        We respond within one business day.
      </p>
    </form>
  );
}
