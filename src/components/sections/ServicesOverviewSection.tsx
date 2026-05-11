import Link from "next/link";
import SectionHeader from "@/components/ui/SectionHeader";
import ServiceCard from "@/components/ui/ServiceCard";
import {
  Code2,
  Globe,
  Wrench,
  RefreshCw,
  HeadphonesIcon,
  Lightbulb,
  ArrowRight,
} from "lucide-react";

/* ============================================================
   Services Overview Section — Homepage
   ============================================================ */

const services = [
  {
    icon: Code2,
    title: "Custom Software Development",
    description:
      "Bespoke applications engineered to your exact operational requirements — built for scale, reliability, and long-term maintainability.",
  },
  {
    icon: Globe,
    title: "Enterprise Web Applications",
    description:
      "Robust, secure web platforms for complex workflows, integrations, and high-availability enterprise environments.",
  },
  {
    icon: Wrench,
    title: "Software Maintenance & AMC",
    description:
      "Annual maintenance contracts that keep your systems healthy, secure, and current — with predictable costs and SLA guarantees.",
  },
  {
    icon: RefreshCw,
    title: "Legacy System Modernization",
    description:
      "Systematic migration of aging systems to modern architectures without disrupting business continuity.",
  },
  {
    icon: HeadphonesIcon,
    title: "Long-term Technical Support",
    description:
      "Dedicated support teams embedded in your environment, providing responsive assistance over the long term.",
  },
  {
    icon: Lightbulb,
    title: "Technical Consulting",
    description:
      "Independent, vendor-neutral advice on software architecture, technology strategy, and digital transformation.",
  },
];

export default function ServicesOverviewSection() {
  return (
    <section
      id="services-overview"
      aria-labelledby="services-overview-heading"
      className="section-padding bg-white border-b border-slate-100"
    >
      <div className="container-narrow">
        <SectionHeader
          id="services-overview-heading"
          label="What we do"
          title="End-to-end software engineering services"
          subtitle="From initial development to ongoing maintenance, we provide the full spectrum of services an enterprise organization needs from a technology partner."
        />

        {/* Service cards grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>

        {/* Link to full services page */}
        <div className="mt-10 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors"
            aria-label="View all services offered by Fluxx Engine"
          >
            View all services
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
