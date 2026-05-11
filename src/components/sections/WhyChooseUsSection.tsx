import SectionHeader from "@/components/ui/SectionHeader";
import {
  Clock,
  FileText,
  Lock,
  Users,
  TrendingUp,
  MessageSquare,
} from "lucide-react";

/* ============================================================
   Why Choose Us Section — Homepage
   ============================================================ */

const reasons = [
  {
    icon: FileText,
    title: "Domain-aware engineering",
    description:
      "We understand the compliance requirements, procurement processes, and operational constraints of government and enterprise environments.",
  },
  {
    icon: Clock,
    title: "Long-term commitment",
    description:
      "We are not a project shop. We build relationships — offering AMC contracts, ongoing support, and team augmentation over years, not months.",
  },
  {
    icon: Lock,
    title: "Security-first design",
    description:
      "Every system we build follows security-by-design principles, with regular audits, penetration testing, and compliance validation.",
  },
  {
    icon: Users,
    title: "Dedicated engineering teams",
    description:
      "Your project is not passed to a general pool. You get a dedicated team that understands your systems deeply.",
  },
  {
    icon: TrendingUp,
    title: "Scalable architectures",
    description:
      "We engineer for growth — systems designed to handle increasing load and evolving requirements without costly rewrites.",
  },
  {
    icon: MessageSquare,
    title: "Transparent communication",
    description:
      "Regular reporting, structured reviews, and a single point of contact ensure you are never left wondering about project status.",
  },
];

export default function WhyChooseUsSection() {
  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-heading"
      className="section-padding bg-white border-b border-slate-100"
    >
      <div className="container-narrow">
        <SectionHeader
          id="why-heading"
          label="Why Fluxx Engine"
          title="Built for the demands of serious organizations"
          subtitle="What sets us apart is not just technical competence — it is our understanding of the operational reality your organization faces."
        />

        {/* Reasons grid */}
        <dl className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="flex flex-col gap-3 p-5 rounded-xl border border-slate-100 bg-slate-50 hover:border-slate-200 hover:bg-white transition-all duration-200"
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-blue-50 text-blue-600 shrink-0">
                <Icon size={20} aria-hidden="true" />
              </div>
              <div>
                <dt className="text-sm font-semibold text-slate-900">{title}</dt>
                <dd className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  {description}
                </dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
