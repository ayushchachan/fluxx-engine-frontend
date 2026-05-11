import type { Metadata } from "next";
import PageShell from "@/components/layout/PageShell";
import SectionHeader from "@/components/ui/SectionHeader";
import ContactForm from "@/components/ui/ContactForm";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

/* ============================================================
   Contact Page Metadata
   ============================================================ */
export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Fluxx Engine. We respond to all enquiries within one business day.",
};

/* ============================================================
   Contact detail cards
   ============================================================ */
const contactDetails = [
  {
    icon: Mail,
    label: "Email",
    value: "fluxxengine@gmail.com",
    detail: "We respond within one business day",
    href: "mailto:fluxxengine@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 9462994606",
    detail: "Monday to Friday, 9am–6pm IST",
    href: "tel:+919462994606",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "India",
    detail: "Available for on-site engagements nationwide",
    href: null,
  },
  {
    icon: Clock,
    label: "Support hours",
    value: "Mon–Fri, 9am–6pm IST",
    detail: "Emergency support available for AMC clients",
    href: null,
  },
];

/* ============================================================
   Contact Page
   ============================================================ */
export default function ContactPage() {
  return (
    <PageShell>
      {/* Page header */}
      <div className="bg-slate-50 border-b border-slate-200 py-14 md:py-20">
        <div className="container-narrow">
          <SectionHeader
            label="Get in touch"
            title="Talk to our engineering team"
            subtitle="Whether you have a project in mind, need an AMC for an existing system, or want expert advice — we are ready to help."
            as="h1"
          />
        </div>
      </div>

      {/* Contact content */}
      <div className="section-padding bg-white">
        <div className="container-narrow">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">

            {/* Contact form — wider column */}
            <div className="lg:col-span-3">
              <h2 className="text-lg font-semibold text-slate-900 mb-6">
                Send us a message
              </h2>
              <ContactForm />
            </div>

            {/* Contact details — narrower column */}
            <div className="lg:col-span-2">
              <h2 className="text-lg font-semibold text-slate-900 mb-6">
                Contact information
              </h2>

              <div className="flex flex-col gap-4">
                {contactDetails.map(({ icon: Icon, label, value, detail, href }) => (
                  <div
                    key={label}
                    className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200"
                  >
                    <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-white border border-slate-200 text-blue-600 shrink-0">
                      <Icon size={16} aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-0.5">
                        {label}
                      </p>
                      {href ? (
                        <a
                          href={href}
                          className="text-sm font-medium text-slate-900 hover:text-blue-600 transition-colors"
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="text-sm font-medium text-slate-900">
                          {value}
                        </p>
                      )}
                      <p className="mt-0.5 text-xs text-slate-500">{detail}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Additional note */}
              <div className="mt-6 p-4 rounded-xl bg-blue-50 border border-blue-100">
                <p className="text-sm text-blue-800 leading-relaxed">
                  <strong className="font-semibold">For AMC enquiries:</strong> If
                  you already have an active support contract, please use the
                  dedicated support channel provided in your contract documentation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
