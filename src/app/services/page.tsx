import type { Metadata } from "next";
import PageShell from "@/components/layout/PageShell";
import SectionHeader from "@/components/ui/SectionHeader";
import CTASection from "@/components/sections/CTASection";
import {
  Code2,
  Globe,
  Wrench,
  RefreshCw,
  HeadphonesIcon,
  Lightbulb,
  CheckCircle2,
} from "lucide-react";

/* ============================================================
   Services Page Metadata
   ============================================================ */
export const metadata: Metadata = {
  title: "Services",
  description:
    "Custom software development, enterprise web applications, software maintenance and AMC, legacy modernization, technical support, and consulting — Fluxx Engine.",
};

/* ============================================================
   Services data
   ============================================================ */
const services = [
  {
    id: "custom-software",
    icon: Code2,
    title: "Custom Software Development",
    tagline: "Built exactly for your requirements",
    description:
      "Off-the-shelf software rarely fits the operational complexity of government or enterprise environments. We build bespoke applications engineered from the ground up — designed for your workflows, integrated with your existing systems, and built to last.",
    features: [
      "Requirements analysis and functional specification",
      "Architecture design and technology selection",
      "Agile development with regular stakeholder reviews",
      "Unit, integration, and acceptance testing",
      "Deployment, documentation, and handover",
      "Post-deployment support and training",
    ],
  },
  {
    id: "enterprise-web",
    icon: Globe,
    title: "Enterprise Web Applications",
    tagline: "Secure, scalable platforms for complex organizations",
    description:
      "Enterprise web applications must handle complex workflows, integrate with multiple backend systems, support hundreds of concurrent users, and operate with near-zero downtime. We design and build platforms that meet these demands.",
    features: [
      "Multi-role access control and authentication",
      "REST and GraphQL API design and development",
      "High-availability infrastructure architecture",
      "Third-party system integration (ERP, CRM, databases)",
      "Performance optimization and load testing",
      "Security hardening and compliance validation",
    ],
  },
  {
    id: "maintenance",
    icon: Wrench,
    title: "Software Maintenance & AMC",
    tagline: "Keep your systems healthy with predictable costs",
    description:
      "Annual Maintenance Contracts give you peace of mind. We handle bug resolution, security patches, compatibility updates, and performance monitoring — ensuring your systems remain operational and secure throughout the year.",
    features: [
      "Defined SLA with response and resolution commitments",
      "Regular security patches and dependency updates",
      "Performance monitoring and proactive alerting",
      "Bug fixing and minor feature enhancements",
      "Monthly health and activity reports",
      "Priority support escalation procedures",
    ],
  },
  {
    id: "modernization",
    icon: RefreshCw,
    title: "Legacy System Modernization",
    tagline: "Migrate forward without disrupting operations",
    description:
      "Many organizations operate on aging systems that are expensive to maintain, resistant to change, and carry technical and security risk. We modernize these systems incrementally — preserving institutional knowledge while adopting contemporary architectures.",
    features: [
      "Legacy system audit and risk assessment",
      "Modernization strategy and phased roadmap",
      "Incremental migration with parallel running",
      "Data migration and integrity validation",
      "Staff training on new systems",
      "Documentation of modernized architecture",
    ],
  },
  {
    id: "support",
    icon: HeadphonesIcon,
    title: "Long-term Technical Support",
    tagline: "A dedicated technical team embedded in your environment",
    description:
      "Beyond AMC, some organizations need a persistent technical presence — a team that understands their systems deeply and can respond to complex, context-sensitive issues. We provide embedded technical support over multi-year engagements.",
    features: [
      "Dedicated engineers assigned to your account",
      "Familiarity with your full system landscape",
      "On-site and remote support options",
      "Incident response and root cause analysis",
      "Capacity planning and scaling advisory",
      "Technology roadmap guidance",
    ],
  },
  {
    id: "consulting",
    icon: Lightbulb,
    title: "Technical Consulting",
    tagline: "Independent advice on your technology decisions",
    description:
      "When you need an objective technical perspective — for procurement decisions, technology strategy, architecture review, or vendor evaluation — our consulting practice provides evidence-based guidance without commercial bias.",
    features: [
      "Technology and architecture audits",
      "Vendor and product evaluation",
      "Digital transformation strategy",
      "Build vs. buy analysis",
      "Security and compliance review",
      "CTO advisory and fractional CTO services",
    ],
  },
];

/* ============================================================
   Services Page
   ============================================================ */
export default function ServicesPage() {
  return (
    <PageShell>
      {/* Page header */}
      <div className="bg-slate-50 border-b border-slate-200 py-14 md:py-20">
        <div className="container-narrow">
          <SectionHeader
            label="Our services"
            title="Full-spectrum software engineering services"
            subtitle="From initial development through to long-term maintenance and strategic consulting — we cover every stage of your software lifecycle."
            as="h1"
          />
        </div>
      </div>

      {/* Services list */}
      <div className="container-narrow py-16 lg:py-20">
        <div className="flex flex-col gap-16 lg:gap-20">
          {services.map(({ id, icon: Icon, title, tagline, description, features }, index) => (
            <article
              key={id}
              id={id}
              aria-labelledby={`service-${id}-heading`}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-10 items-start ${
                index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >
              {/* Text */}
              <div>
                {/* Icon + label */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-blue-50 text-blue-600 shrink-0">
                    <Icon size={20} aria-hidden="true" />
                  </div>
                  <span className="text-xs font-semibold text-blue-600 uppercase tracking-widest">
                    {tagline}
                  </span>
                </div>

                <h2
                  id={`service-${id}-heading`}
                  className="text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight leading-tight mb-4"
                >
                  {title}
                </h2>
                <p className="text-slate-600 leading-relaxed">{description}</p>
              </div>

              {/* Features */}
              <div className="bg-slate-50 rounded-xl border border-slate-200 p-6">
                <h3 className="text-sm font-semibold text-slate-700 uppercase tracking-widest mb-4">
                  What&apos;s included
                </h3>
                <ul className="flex flex-col gap-3" role="list">
                  {features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <CheckCircle2
                        size={16}
                        className="text-blue-500 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="text-sm text-slate-700">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>

      <CTASection />
    </PageShell>
  );
}
