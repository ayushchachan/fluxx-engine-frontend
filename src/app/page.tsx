import type { Metadata } from "next";
import PageShell from "@/components/layout/PageShell";
import HeroSection from "@/components/sections/HeroSection";
import OverviewSection from "@/components/sections/OverviewSection";
import ServicesOverviewSection from "@/components/sections/ServicesOverviewSection";
import ProcessSection from "@/components/sections/ProcessSection";
import WhyChooseUsSection from "@/components/sections/WhyChooseUsSection";
import CTASection from "@/components/sections/CTASection";

/* ============================================================
   Homepage Metadata
   ============================================================ */
export const metadata: Metadata = {
  title: "Fluxx Engine — Software Engineering & IT Services",
  description:
    "Enterprise-grade custom software development, maintenance, legacy modernization, and technical consulting for government, enterprise, and educational institutions.",
};

/* ============================================================
   Homepage
   ============================================================ */
export default function HomePage() {
  return (
    <PageShell>
      <HeroSection />
      <OverviewSection />
      <ServicesOverviewSection />
      <ProcessSection />
      <WhyChooseUsSection />
      <CTASection />
    </PageShell>
  );
}
