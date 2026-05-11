import type { Metadata } from "next";
import PageShell from "@/components/layout/PageShell";
import SectionHeader from "@/components/ui/SectionHeader";
import CTASection from "@/components/sections/CTASection";
import {
  Landmark,
  Building2,
  GraduationCap,
  HeartPulse,
  Package,
  Shield,
} from "lucide-react";

/* ============================================================
   Industries Page Metadata
   ============================================================ */
export const metadata: Metadata = {
  title: "Industries",
  description:
    "Fluxx Engine serves government organizations, enterprises, educational institutions, and more — delivering software built for each sector's unique requirements.",
};

/* ============================================================
   Industries data
   ============================================================ */
const industries = [
  {
    id: "government",
    icon: Landmark,
    title: "Government & Public Sector",
    description:
      "Government software must be secure, accessible, maintainable across political cycles, and built to serve citizens effectively. We have deep experience in the procurement processes, compliance obligations, and operational realities of public sector IT.",
    challenges: [
      "Strict data sovereignty and security requirements",
      "Long procurement and approval cycles",
      "Need for long-term support and AMC contracts",
      "Integration with legacy government systems",
      "High availability for citizen-facing services",
    ],
    solutions: [
      "Citizen portals and e-governance platforms",
      "Internal workflow and case management systems",
      "Document and record management systems",
      "Reporting and analytics dashboards",
      "Legacy modernization of government systems",
    ],
  },
  {
    id: "enterprise",
    icon: Building2,
    title: "Enterprise Organizations",
    description:
      "Large enterprises operate complex, multi-system environments with demanding performance, integration, and scalability requirements. We build enterprise software that fits into your existing landscape and scales as you grow.",
    challenges: [
      "Complex ERP, CRM, and database integrations",
      "Multi-department workflow coordination",
      "Data security and access control at scale",
      "Performance under high concurrent usage",
      "Technology standardization across divisions",
    ],
    solutions: [
      "Custom enterprise resource planning modules",
      "Workflow automation and BPM systems",
      "Business intelligence and reporting platforms",
      "API integration and middleware development",
      "Enterprise application modernization",
    ],
  },
  {
    id: "education",
    icon: GraduationCap,
    title: "Educational Institutions",
    description:
      "Universities, schools, and training organizations need software that manages thousands of users, integrates with administrative systems, and supports the unique workflows of academic environments.",
    challenges: [
      "Managing large student and faculty databases",
      "Integration with academic ERP systems",
      "Seasonal load spikes during admissions and exams",
      "FERPA and data privacy compliance",
      "Long-term maintenance with limited IT staff",
    ],
    solutions: [
      "Student information and management systems",
      "Online learning and course management platforms",
      "Admission and enrollment portals",
      "Library and resource management systems",
      "Alumni and engagement platforms",
    ],
  },
  {
    id: "healthcare",
    icon: HeartPulse,
    title: "Healthcare & Medical Institutions",
    description:
      "Healthcare software carries the highest stakes — patient data must be protected, systems must be reliable, and workflows must support clinical accuracy. We build healthcare systems that meet these demands.",
    challenges: [
      "HIPAA compliance and patient data protection",
      "24/7 availability requirements",
      "Integration with medical devices and HL7 systems",
      "Complex role-based access control",
      "Audit trails and regulatory reporting",
    ],
    solutions: [
      "Patient management and records systems",
      "Appointment scheduling platforms",
      "Medical billing and claims systems",
      "Clinical workflow tools",
      "Healthcare analytics dashboards",
    ],
  },
  {
    id: "manufacturing",
    icon: Package,
    title: "Manufacturing & Supply Chain",
    description:
      "Manufacturing organizations need tight integration between production, inventory, logistics, and finance systems. We build operational software that improves visibility, reduces manual work, and supports decision-making.",
    challenges: [
      "Real-time production and inventory tracking",
      "Multi-location operational coordination",
      "Integration with ERP and SCADA systems",
      "Supplier and procurement management",
      "Quality control and compliance tracking",
    ],
    solutions: [
      "Manufacturing execution systems (MES)",
      "Inventory and warehouse management",
      "Supply chain visibility platforms",
      "Quality management systems",
      "Production planning and scheduling tools",
    ],
  },
  {
    id: "defence-security",
    icon: Shield,
    title: "Defence & Security",
    description:
      "Defence and security organizations operate with the most demanding confidentiality, integrity, and availability requirements. We design systems for air-gapped and high-security environments.",
    challenges: [
      "Air-gapped and classified network environments",
      "Strict need-to-know access controls",
      "Tamper-proof audit logging",
      "Hardware security integration",
      "Long-term supportability",
    ],
    solutions: [
      "Secure information management systems",
      "Personnel and access management tools",
      "Operational logistics and tracking systems",
      "Encrypted communications platforms",
      "Incident and threat management dashboards",
    ],
  },
];

/* ============================================================
   Industries Page
   ============================================================ */
export default function IndustriesPage() {
  return (
    <PageShell>
      {/* Page header */}
      <div className="bg-slate-50 border-b border-slate-200 py-14 md:py-20">
        <div className="container-narrow">
          <SectionHeader
            label="Industries"
            title="Software for organizations that cannot afford to fail"
            subtitle="Every sector we serve has its own requirements, constraints, and risk profile. We bring domain-specific understanding to every engagement."
            as="h1"
          />
        </div>
      </div>

      {/* Industries list */}
      <div className="container-narrow py-16 lg:py-20">
        <div className="flex flex-col gap-16">
          {industries.map(({ id, icon: Icon, title, description, challenges, solutions }) => (
            <article
              key={id}
              id={id}
              aria-labelledby={`industry-${id}-heading`}
              className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-16 border-b border-slate-100 last:border-0 last:pb-0"
            >
              {/* Header column */}
              <div className="lg:col-span-1">
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-blue-50 text-blue-600 shrink-0">
                    <Icon size={20} aria-hidden="true" />
                  </div>
                </div>
                <h2
                  id={`industry-${id}-heading`}
                  className="text-xl sm:text-2xl font-semibold text-slate-900 tracking-tight leading-snug mb-3"
                >
                  {title}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {description}
                </p>
              </div>

              {/* Detail columns */}
              <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Challenges */}
                <div className="bg-slate-50 rounded-xl border border-slate-200 p-5">
                  <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-3">
                    Common challenges
                  </h3>
                  <ul className="flex flex-col gap-2.5" role="list">
                    {challenges.map((c) => (
                      <li key={c} className="flex items-start gap-2">
                        <span
                          className="mt-1.5 w-1.5 h-1.5 rounded-full bg-slate-400 shrink-0"
                          aria-hidden="true"
                        />
                        <span className="text-sm text-slate-700">{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Solutions */}
                <div className="bg-blue-50 rounded-xl border border-blue-100 p-5">
                  <h3 className="text-xs font-semibold text-blue-600 uppercase tracking-widest mb-3">
                    Solutions we provide
                  </h3>
                  <ul className="flex flex-col gap-2.5" role="list">
                    {solutions.map((s) => (
                      <li key={s} className="flex items-start gap-2">
                        <span
                          className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0"
                          aria-hidden="true"
                        />
                        <span className="text-sm text-slate-700">{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <CTASection />
    </PageShell>
  );
}
