import Link from "next/link";
import { Zap, Mail, Phone, MapPin, ArrowRight } from "lucide-react";

/* ============================================================
   Footer link groups
   ============================================================ */
const footerLinks = {
  services: [
    { label: "Custom Software Development", href: "/services#custom-software" },
    { label: "Enterprise Web Applications", href: "/services#enterprise-web" },
    { label: "Software Maintenance & AMC", href: "/services#maintenance" },
    { label: "Legacy Modernization", href: "/services#modernization" },
    { label: "Technical Consulting", href: "/services#consulting" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Industries", href: "/industries" },
    { label: "Contact", href: "/contact" },
  ],
  industries: [
    { label: "Government & Public Sector", href: "/industries#government" },
    { label: "Enterprise", href: "/industries#enterprise" },
    { label: "Education", href: "/industries#education" },
    { label: "Healthcare", href: "/industries#healthcare" },
  ],
};

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "fluxxengine@gmail.com",
    href: "mailto:fluxxengine@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 9462994606",
    href: "tel:+919462994606",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "India",
    href: null,
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      role="contentinfo"
      className="bg-slate-900 text-slate-300"
    >
      {/* Main footer content */}
      <div className="container-narrow py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">

          {/* Brand column */}
          <div className="lg:col-span-1">
            <Link
              href="/"
              aria-label="Fluxx Engine — Home"
              className="inline-flex items-center gap-2 mb-4 group"
            >
              <span className="flex items-center justify-center w-8 h-8 rounded-md bg-blue-600 text-white transition-colors group-hover:bg-blue-500">
                <Zap size={16} strokeWidth={2.5} aria-hidden="true" />
              </span>
              <span className="text-[15px] font-semibold tracking-tight text-white">
                Fluxx Engine
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed mb-6 max-w-xs">
              Engineering reliable software systems for governments, enterprises,
              and educational institutions across India.
            </p>

            {/* Contact info */}
            <ul className="flex flex-col gap-3" role="list">
              {contactInfo.map(({ icon: Icon, label, value, href }) => (
                <li key={label} className="flex items-start gap-2.5">
                  <Icon
                    size={15}
                    className="text-slate-500 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  {href ? (
                    <a
                      href={href}
                      aria-label={`${label}: ${value}`}
                      className="text-sm text-slate-400 hover:text-white transition-colors"
                    >
                      {value}
                    </a>
                  ) : (
                    <span className="text-sm text-slate-400">{value}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Services column */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-widest mb-4">
              Services
            </h3>
            <ul className="flex flex-col gap-2.5" role="list">
              {footerLinks.services.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-slate-400 hover:text-white transition-colors flex items-center gap-1.5 group"
                  >
                    <ArrowRight
                      size={12}
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                      aria-hidden="true"
                    />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries column */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-widest mb-4">
              Industries
            </h3>
            <ul className="flex flex-col gap-2.5" role="list">
              {footerLinks.industries.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-slate-400 hover:text-white transition-colors flex items-center gap-1.5 group"
                  >
                    <ArrowRight
                      size={12}
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                      aria-hidden="true"
                    />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company column */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-widest mb-4">
              Company
            </h3>
            <ul className="flex flex-col gap-2.5" role="list">
              {footerLinks.company.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-slate-400 hover:text-white transition-colors flex items-center gap-1.5 group"
                  >
                    <ArrowRight
                      size={12}
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                      aria-hidden="true"
                    />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Footer bottom bar */}
      <div className="border-t border-slate-800">
        <div className="container-narrow py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-500">
            &copy; {currentYear} Fluxx Engine. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link
              href="/privacy"
              className="text-xs text-slate-500 hover:text-slate-300 transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="text-xs text-slate-500 hover:text-slate-300 transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
