import { EngagementOptions } from "@/components/engagement-options";
import { CommercialPreview } from "@/components/commercial-preview";
import { IndustryShowcase } from "@/components/industry/industry-showcase";
import { Hero } from "@/components/home/hero";
import { ServicesShowcase } from "@/components/home/showcase/services-showcase";
import { MethodSection } from "@/components/home/sections";
import { CTA } from "@/components/footer";
import { LeadMagnet } from "@/components/client/lead-magnet";
import styles from "@/styles/home-scroll.module.css";
import { Reveal } from "@/components/reveal";
export default function Home() {
  return (
    <div className={styles.home}>
      <Hero />
      <ServicesShowcase />
      <EngagementOptions />
      <Reveal variant="fade-up"><IndustryShowcase /></Reveal>
      <CommercialPreview />
      <Reveal variant="fade-up"><LeadMagnet /></Reveal>
      <MethodSection />
      <Reveal variant="fade-up"><CTA /></Reveal>
    </div>
  );
}
