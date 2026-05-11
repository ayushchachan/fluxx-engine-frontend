import type { ReactNode, ElementType } from "react";

/* ============================================================
   ServiceCard — used on both the homepage overview and services page
   ============================================================ */
interface ServiceCardProps {
  /** Lucide icon component */
  icon: ElementType;
  title: string;
  description: string;
  /** Optional list of bullet points */
  features?: string[];
  /** Optional anchor ID for deep linking */
  id?: string;
  /** Show extended variant with feature list */
  extended?: boolean;
}

export default function ServiceCard({
  icon: Icon,
  title,
  description,
  features = [],
  id,
  extended = false,
}: ServiceCardProps) {
  return (
    <article
      id={id}
      className="group flex flex-col bg-white border border-slate-200 rounded-xl p-6 hover:border-slate-300 hover:shadow-md transition-all duration-200"
      aria-label={title}
    >
      {/* Icon */}
      <div className="flex items-center justify-center w-11 h-11 rounded-lg bg-blue-50 text-blue-600 mb-4 group-hover:bg-blue-100 transition-colors shrink-0">
        <Icon size={22} aria-hidden="true" />
      </div>

      {/* Title */}
      <h3 className="text-base font-semibold text-slate-900 mb-2 leading-snug">
        {title}
      </h3>

      {/* Description */}
      <p className="text-sm text-slate-600 leading-relaxed flex-1">
        {description}
      </p>

      {/* Optional feature list */}
      {extended && features.length > 0 && (
        <ul className="mt-4 flex flex-col gap-2" role="list" aria-label={`${title} features`}>
          {features.map((feat) => (
            <li
              key={feat}
              className="flex items-start gap-2 text-sm text-slate-600"
            >
              <span
                className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0"
                aria-hidden="true"
              />
              {feat}
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
