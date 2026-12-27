import { services } from "@/lib/content";
import { Headline, Reveal } from "../motion";
import { ServiceCarousel } from "../service-carousel";
import { Container, Inline3D, Panel } from "../ui";

export function ServicesPanel() {
  return (
    <div id="services" className="scroll-mt-24 pt-3 sm:pt-6">
      <Panel tone="sky" className="py-20 sm:py-28">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <Headline
              className="display text-[clamp(3rem,7vw,6.5rem)]"
              lines={[
                "Six expertises,",
                <>
                  <Inline3D kind="ring" color="sky" /> une seule
                </>,
                "équipe.",
              ]}
            />
            <Reveal className="max-w-lg text-lg text-ink/75 lg:justify-self-end">
              Du design au code, du site vitrine à l&apos;application métier. Les prix de départ sont affichés : vous
              savez où vous allez avant même notre premier appel.
            </Reveal>
          </div>
        </Container>
        <Reveal className="mt-12">
          <ServiceCarousel services={services} />
        </Reveal>
      </Panel>
    </div>
  );
}
