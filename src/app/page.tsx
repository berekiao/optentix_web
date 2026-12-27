import { StudioCta, StudioFaq, StudioFooter } from "@/components/studio/closing";
import { StudioHeader } from "@/components/studio/header";
import { StudioHero } from "@/components/studio/hero";
import { StudioMethod } from "@/components/studio/method";
import { StudioPricing } from "@/components/studio/pricing";
import { StudioResults } from "@/components/studio/results";
import { StudioServices } from "@/components/studio/services";
import { StudioVoices } from "@/components/studio/voices";
import { StudioWork } from "@/components/studio/work";

export default function Home() {
  return (
    <div className="studio bg-canvas text-fg">
      <StudioHeader />
      <main>
        <StudioHero />
        <StudioServices />
        <StudioWork />
        <StudioMethod />
        <StudioResults />
        <StudioVoices />
        <StudioPricing />
        <StudioFaq />
        <StudioCta />
      </main>
      <StudioFooter />
    </div>
  );
}
