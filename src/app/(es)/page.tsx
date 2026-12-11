import { CommercialPreview } from "@/components/commercial-preview";
import { IndustryShowcase } from "@/components/industry/industry-showcase";
import { Hero } from "@/components/home/hero";
import { ServicesShowcase } from "@/components/home/showcase/services-showcase";
import { MethodSection } from "@/components/home/sections";
import { CTA } from "@/components/footer";
import { CaseStudies } from "@/components/case-studies";
import { LeadMagnet } from "@/components/client/lead-magnet";
export default function Home() {
  return (
    <>
      <Hero />
      <ServicesShowcase />
      <IndustryShowcase />
      <CommercialPreview />
      <CaseStudies />
      <LeadMagnet />
      <MethodSection />
      <CTA />
    </>
  );
}
