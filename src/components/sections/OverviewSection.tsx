import SectionHeader from "@/components/ui/SectionHeader";
import { Building2, GraduationCap, Landmark, Layers } from "lucide-react";

/* ============================================================
   Company Overview Section — Homepage
   ============================================================ */

const stats = [
  { value: "10+", label: "Years of engineering experience" },
  { value: "50+", label: "Enterprise projects delivered" },
  { value: "99%", label: "Client retention rate" },
  { value: "24/7", label: "Technical support availability" },
];

const clientTypes = [
  { icon: Landmark, label: "Government" },
  { icon: Building2, label: "Enterprises" },
  { icon: GraduationCap, label: "Education" },
  { icon: Layers, label: "Public Sector" },
];

export default function OverviewSection() {
  return (
    <section
      aria-labelledby="overview-heading"
      className="section-padding bg-slate-50 border-b border-slate-100"
    >
      <div className="container-narrow">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left — text */}
          <div>
            <SectionHeader
              label="Who we are"
              title="A dependable engineering partner for complex organizations"
              align="left"
              as="h2"
            />
            <p className="mt-5 text-slate-600 leading-relaxed">
              Fluxx Engine was founded on one principle: organizations that
              depend on software deserve an engineering partner they can trust —
              one that understands the operational realities of government,
              enterprise, and institutional environments.
            </p>
            <p className="mt-4 text-slate-600 leading-relaxed">
              We specialize in building systems that are maintainable,
              extensible, and designed for the long term. From initial
              architecture to annual maintenance contracts and legacy
              modernization, we are with you at every stage.
            </p>

            {/* Client type badges */}
            <div className="mt-8 flex flex-wrap gap-3" aria-label="Types of clients we serve">
              {clientTypes.map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-slate-200 bg-white text-sm text-slate-700 font-medium"
                >
                  <Icon size={14} className="text-slate-500" aria-hidden="true" />
                  {label}
                </span>
              ))}
            </div>
          </div>

          {/* Right — stats grid */}
          <div
            className="grid grid-cols-2 gap-4"
            aria-label="Company statistics"
          >
            {stats.map(({ value, label }) => (
              <div
                key={label}
                className="flex flex-col p-5 bg-white rounded-xl border border-slate-200"
              >
                <span
                  className="text-3xl font-semibold text-slate-900 tracking-tight"
                  aria-label={value}
                >
                  {value}
                </span>
                <span className="mt-1 text-sm text-slate-500 leading-snug">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
