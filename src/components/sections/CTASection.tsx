import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";

/* ============================================================
   CTA Section — Homepage
   ============================================================ */
export default function CTASection() {
  return (
    <section
      id="cta"
      aria-labelledby="cta-heading"
      className="section-padding bg-slate-900"
    >
      <div className="container-narrow">
        <div className="max-w-3xl mx-auto text-center">
          {/* Label */}
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-blue-400 mb-4">
            Ready to start?
          </span>

          {/* Heading */}
          <h2
            id="cta-heading"
            className="text-3xl sm:text-4xl font-semibold text-white tracking-tight leading-tight text-balance"
          >
            Let&apos;s build something reliable together
          </h2>

          {/* Subtext */}
          <p className="mt-4 text-slate-400 text-base sm:text-lg leading-relaxed">
            Whether you need a new system built from scratch, an existing one
            maintained, or expert advice on your technology strategy — we are
            here to help.
          </p>

          {/* CTA buttons */}
          <div className="mt-8 flex flex-wrap gap-3 justify-center">
            <Link
              href="/contact"
              id="cta-contact-link"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white text-slate-900 text-sm font-medium hover:bg-slate-100 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Mail size={16} aria-hidden="true" />
              Contact us
            </Link>
            <Link
              href="/services"
              id="cta-services-link"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-slate-700 text-slate-300 text-sm font-medium hover:bg-slate-800 hover:text-white transition-colors"
            >
              Explore services
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          {/* Micro-trust note */}
          <p className="mt-6 text-xs text-slate-500">
            No sales pressure. We respond within one business day.
          </p>
        </div>
      </div>
    </section>
  );
}
