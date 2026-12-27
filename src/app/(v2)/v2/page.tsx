import type { Metadata } from "next";
import { Cta } from "@/components/sections/cta";
import { Faq } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";
import { LivePanel } from "@/components/sections/live-panel";
import { Method } from "@/components/sections/method";
import { Pillars } from "@/components/sections/pillars";
import { PricingSection } from "@/components/sections/pricing-section";
import { ServicesPanel } from "@/components/sections/services-panel";
import { TeamPanel } from "@/components/sections/team-panel";
import { Testimonials } from "@/components/sections/testimonials";
import { WorkPanel } from "@/components/sections/work-panel";

export const metadata: Metadata = {
  title: "Version 2",
  robots: { index: false },
};

export default function HomeV2() {
  return (
    <>
      <Hero />
      <Pillars />
      <LivePanel />
      <TeamPanel />
      <ServicesPanel />
      <Method />
      <WorkPanel />
      <Testimonials />
      <PricingSection />
      <Faq />
      <Cta />
    </>
  );
}
