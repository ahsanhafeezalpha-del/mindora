import { ScrollProgress } from "@/components/scroll-progress";
import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero/hero";
import { ProofStrip } from "@/components/proof-strip";
import { AboutSection } from "@/components/about-section";
import { BenefitsSection } from "@/components/benefits-section";
import { ProcessSection } from "@/components/process-section";
import { CommunitySection } from "@/components/community-section";
import { ClosingCta } from "@/components/closing-cta";
import { SiteFooter } from "@/components/site-footer";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <SiteHeader />
      <main>
        <div className="hero-frame">
          <Hero />
        </div>
        <ProofStrip />
        <AboutSection />
        <BenefitsSection />
        <ProcessSection />
        <CommunitySection />
        <ClosingCta />
      </main>
      <SiteFooter />
    </>
  );
}
