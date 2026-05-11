"use client";

import { motion, type Variants } from "framer-motion";
import type { HTMLAttributes, ReactNode } from "react";

/* ============================================================
   Shared fade-up animation variants (re-exported for reuse)
   ============================================================ */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1], delay },
  }),
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    transition: { duration: 0.5, ease: "easeOut", delay },
  }),
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

/* ============================================================
   AnimatedSection — viewport-triggered section wrapper
   ============================================================ */
interface AnimatedSectionProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  delay?: number;
  as?: "section" | "div" | "article";
}

export function AnimatedSection({
  children,
  delay = 0,
  as: Tag = "section",
  className,
  ...props
}: AnimatedSectionProps) {
  const Component = motion[Tag as "div" | "section" | "article"] as React.ElementType;

  return (
    <Component
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      custom={delay}
      variants={fadeUp}
      className={className}
      {...props}
    >
      {children}
    </Component>
  );
}

/* ============================================================
   StaggerList — animates a list of children one by one
   ============================================================ */
export function StaggerList({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      variants={staggerContainer}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ============================================================
   FadeItem — individual item inside a StaggerList
   ============================================================ */
export function FadeItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div variants={fadeUp} className={className}>
      {children}
    </motion.div>
  );
}
