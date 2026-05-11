import type { ReactNode } from "react";

/* ============================================================
   SectionHeader — consistent section titles across all pages
   ============================================================ */
interface SectionHeaderProps {
  /** Small overline label above the title */
  label?: string;
  /** Main section heading */
  title: string;
  /** Optional subtitle / body copy below title */
  subtitle?: string;
  /** Alignment: "left" | "center". Default center */
  align?: "left" | "center";
  /** Additional CSS classes on wrapper */
  className?: string;
  /** Override the heading level. Defaults to h2. */
  as?: "h1" | "h2" | "h3";
  /** Dark mode variant (for dark-background sections) */
  dark?: boolean;
  /** Optional id for aria-labelledby support */
  id?: string;
}

export default function SectionHeader({
  label,
  title,
  subtitle,
  align = "center",
  className = "",
  as: Tag = "h2",
  dark = false,
  id,
}: SectionHeaderProps) {
  const isCenter = align === "center";

  return (
    <div
      className={`${isCenter ? "text-center mx-auto" : "text-left"} max-w-3xl ${className}`}
    >
      {/* Overline label */}
      {label && (
        <span
          className={`inline-block text-xs font-semibold uppercase tracking-widest mb-3 px-3 py-1 rounded-full ${
            dark
              ? "text-blue-400 bg-blue-400/10"
              : "text-blue-600 bg-blue-50"
          }`}
        >
          {label}
        </span>
      )}

      {/* Section heading */}
      <Tag
        id={id}
        className={`text-balance font-semibold leading-tight tracking-tight ${
          dark ? "text-white" : "text-slate-900"
        } text-2xl sm:text-3xl lg:text-4xl`}
      >
        {title}
      </Tag>

      {/* Divider line */}
      {!subtitle && (
        <div
          className={`mt-4 ${isCenter ? "mx-auto" : ""} divider`}
          aria-hidden="true"
        />
      )}

      {/* Subtitle */}
      {subtitle && (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed ${
            dark ? "text-slate-400" : "text-slate-600"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
