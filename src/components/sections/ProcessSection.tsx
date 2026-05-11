import SectionHeader from "@/components/ui/SectionHeader";

/* ============================================================
   Development Process Section — Homepage
   ============================================================ */

const steps = [
  {
    number: "01",
    title: "Discovery & Requirements",
    description:
      "We conduct structured discovery sessions to understand your operational context, existing systems, constraints, and outcomes you need to achieve.",
  },
  {
    number: "02",
    title: "Architecture & Planning",
    description:
      "Our architects design a technical blueprint — selecting appropriate technologies, defining integration points, and establishing quality benchmarks.",
  },
  {
    number: "03",
    title: "Iterative Development",
    description:
      "Development proceeds in structured sprints with regular reviews. You have full visibility into progress at every stage.",
  },
  {
    number: "04",
    title: "Testing & Quality Assurance",
    description:
      "Comprehensive testing — unit, integration, performance, and security — is built into every delivery, not bolted on at the end.",
  },
  {
    number: "05",
    title: "Deployment & Handover",
    description:
      "We manage deployment to your environment, conduct training, produce documentation, and ensure a smooth go-live.",
  },
  {
    number: "06",
    title: "Ongoing Support & Maintenance",
    description:
      "Post-deployment, we remain your technical partner — monitoring, maintaining, and evolving the system as your organization grows.",
  },
];

export default function ProcessSection() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="section-padding bg-slate-50 border-b border-slate-100"
    >
      <div className="container-narrow">
        <SectionHeader
          id="process-heading"
          label="Our process"
          title="A structured, transparent engineering process"
          subtitle="Every engagement follows a proven methodology that minimizes risk and keeps stakeholders informed at every stage."
        />

        {/* Process steps */}
        <ol
          className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          aria-label="Development process steps"
        >
          {steps.map(({ number, title, description }) => (
            <li
              key={number}
              className="relative flex flex-col bg-white rounded-xl border border-slate-200 p-6 hover:shadow-sm transition-shadow"
            >
              {/* Step number */}
              <span
                className="text-4xl font-semibold text-slate-200 leading-none mb-3 font-mono select-none"
                aria-hidden="true"
              >
                {number}
              </span>
              <h3 className="text-base font-semibold text-slate-900 mb-2">
                {title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
