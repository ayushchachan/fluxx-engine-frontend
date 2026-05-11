"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Clock, Award } from "lucide-react";

/* ============================================================
   Hero Section — Homepage
   ============================================================ */

const trustSignals = [
  { icon: ShieldCheck, text: "ISO-grade engineering standards" },
  { icon: Clock, text: "Responsive support SLAs" },
  { icon: Award, text: "Long-term engagement model" },
];

export default function HeroSection() {
  return (
    <section
      aria-label="Fluxx Engine — Hero"
      className="relative overflow-hidden bg-white border-b border-slate-100"
    >
      {/* Subtle grid background */}
      <div
        className="absolute inset-0 bg-grid-pattern pointer-events-none"
        aria-hidden="true"
      />

      {/* Decorative accent — top right */}
      <div
        className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-blue-50 blur-3xl opacity-60 pointer-events-none"
        aria-hidden="true"
      />

      <div className="container-narrow relative">
        <div className="pt-24 pb-20 md:pt-32 md:pb-28 lg:pt-36 lg:pb-32">
          {/* Overline badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-semibold uppercase tracking-widest mb-6">
              <span
                className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"
                aria-hidden="true"
              />
              Software Engineering &amp; IT Services
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1],
              delay: 0.1,
            }}
            className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-slate-900 leading-tight text-balance max-w-3xl"
          >
            Engineering systems you can{" "}
            <span className="text-blue-600">rely on</span> — for decades.
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1],
              delay: 0.2,
            }}
            className="mt-6 text-lg sm:text-xl text-slate-600 leading-relaxed max-w-2xl"
          >
            Fluxx Engine delivers custom software development, enterprise
            applications, and long-term technical support trusted by government
            bodies, enterprises, and educational institutions.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1],
              delay: 0.3,
            }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Link
              href="/contact"
              id="hero-cta-primary"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-700 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
            >
              Start a project
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link
              href="/services"
              id="hero-cta-secondary"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-slate-300 text-slate-700 text-sm font-medium hover:bg-slate-50 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
            >
              Explore services
            </Link>
          </motion.div>

          {/* Trust signals */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-12 flex flex-wrap gap-5"
          >
            {trustSignals.map(({ icon: Icon, text }) => (
              <div
                key={text}
                className="flex items-center gap-2 text-sm text-slate-500"
              >
                <Icon
                  size={15}
                  className="text-slate-400 shrink-0"
                  aria-hidden="true"
                />
                {text}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
