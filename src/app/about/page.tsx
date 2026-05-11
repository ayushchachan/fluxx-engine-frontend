import type { Metadata } from "next";
import PageShell from "@/components/layout/PageShell";
import SectionHeader from "@/components/ui/SectionHeader";
import CTASection from "@/components/sections/CTASection";
import { Target, Eye, Heart, Users } from "lucide-react";

/* ============================================================
   About Page Metadata
   ============================================================ */
export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Fluxx Engine — our mission, values, and the engineering principles that guide how we build and support software for enterprise organizations.",
};

/* ============================================================
   Values data
   ============================================================ */
const values = [
  {
    icon: Target,
    title: "Engineering integrity",
    description:
      "We build systems correctly — not just quickly. Every architectural decision, code review, and deployment is driven by the question: will this hold up in five years?",
  },
  {
    icon: Eye,
    title: "Radical transparency",
    description:
      "We share project status honestly, surface risks early, and never hide problems. Our clients always know the true state of their project.",
  },
  {
    icon: Heart,
    title: "Long-term thinking",
    description:
      "We optimize for the lifetime value of a system, not the speed of initial delivery. This means better architectures, cleaner code, and lower total cost of ownership.",
  },
  {
    icon: Users,
    title: "Client partnership",
    description:
      "We consider ourselves an extension of your team. Your organizational context matters to us, and we invest time in understanding it deeply.",
  },
];

const principles = [
  {
    title: "Documentation first",
    body: "Every system we deliver is accompanied by comprehensive documentation — architecture diagrams, API references, operational guides, and runbooks.",
  },
  {
    title: "Security by design",
    body: "Security is not an afterthought. It is integrated from requirements definition through to deployment and ongoing maintenance.",
  },
  {
    title: "Minimal dependencies",
    body: "We avoid unnecessary third-party dependencies that introduce risk, licensing issues, or long-term maintenance burdens.",
  },
  {
    title: "Observable systems",
    body: "Every system we deploy includes comprehensive logging, monitoring, and alerting so that operational issues are detected and resolved proactively.",
  },
  {
    title: "Tested thoroughly",
    body: "Our engineering teams maintain test coverage as a core deliverable — not an optional extra — with automated tests at every level.",
  },
  {
    title: "Handover ready",
    body: "We engineer with the assumption that another team may eventually take over. Clean code, good documentation, and sensible structure make this seamless.",
  },
];

/* ============================================================
   About Page
   ============================================================ */
export default function AboutPage() {
  return (
    <PageShell>
      {/* Page header */}
      <div className="bg-slate-50 border-b border-slate-200 py-14 md:py-20">
        <div className="container-narrow">
          <SectionHeader
            label="About us"
            title="An engineering company built for the long term"
            subtitle="Fluxx Engine was founded on the belief that software for critical organizations deserves more than a good launch — it deserves a partner for the long haul."
            as="h1"
          />
        </div>
      </div>

      {/* Story section */}
      <section
        aria-labelledby="story-heading"
        className="section-padding bg-white border-b border-slate-100"
      >
        <div className="container-narrow">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2
                id="story-heading"
                className="text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight leading-snug mb-5"
              >
                Why Fluxx Engine exists
              </h2>
              <div className="flex flex-col gap-4 text-slate-600 leading-relaxed">
                <p>
                  Many software consultancies are optimized for speed of
                  delivery — they build quickly, hand off, and move on.
                  For organizations like startups, that can work. But for
                  government bodies, enterprises, and institutions that depend
                  on their software systems for years or decades, this model
                  creates serious problems.
                </p>
                <p>
                  Fluxx Engine was founded to serve a different kind of client.
                  Organizations that need software built properly — with
                  maintainability, security, and long-term operational
                  reliability as first-class requirements.
                </p>
                <p>
                  We combine deep technical competence with a genuine
                  understanding of the operational realities our clients face:
                  procurement constraints, compliance requirements, limited
                  internal IT capacity, and the political and institutional
                  pressures that shape technology decisions in large
                  organizations.
                </p>
              </div>
            </div>

            {/* Principles */}
            <div>
              <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-widest mb-5">
                Our engineering principles
              </h3>
              <div className="flex flex-col gap-4">
                {principles.map(({ title, body }) => (
                  <div
                    key={title}
                    className="flex items-start gap-3 p-4 rounded-lg bg-slate-50 border border-slate-100"
                  >
                    <div
                      className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0 mt-2"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-semibold text-slate-800">
                        {title}
                      </p>
                      <p className="mt-0.5 text-sm text-slate-600">{body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values section */}
      <section
        aria-labelledby="values-heading"
        className="section-padding bg-slate-50 border-b border-slate-100"
      >
        <div className="container-narrow">
          <SectionHeader
            label="Our values"
            title="What we stand for"
            subtitle="These values guide every engagement, every hire, and every decision we make."
            id="values-heading"
          />

          <dl className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="flex gap-4 p-6 bg-white rounded-xl border border-slate-200"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-blue-50 text-blue-600 shrink-0">
                  <Icon size={20} aria-hidden="true" />
                </div>
                <div>
                  <dt className="font-semibold text-slate-900 text-sm mb-1.5">
                    {title}
                  </dt>
                  <dd className="text-sm text-slate-600 leading-relaxed">
                    {description}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Commitment section */}
      <section
        aria-labelledby="commitment-heading"
        className="section-padding bg-white border-b border-slate-100"
      >
        <div className="container-narrow max-w-3xl mx-auto text-center">
          <h2
            id="commitment-heading"
            className="text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight leading-snug mb-5"
          >
            Our commitment to every client
          </h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Every engagement at Fluxx Engine comes with a set of baseline
            commitments: honest communication, delivered on schedule, code of
            professional quality, and a point of accountability at all times.
          </p>
          <p className="text-slate-600 leading-relaxed">
            We measure our success not by the number of projects we complete,
            but by the number of clients who trust us with their next
            project — and the one after that.
          </p>
        </div>
      </section>

      <CTASection />
    </PageShell>
  );
}
