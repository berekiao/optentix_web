import { plans } from "@/lib/content";
import { Headline, Reveal } from "../motion";
import { Pricing } from "../pricing";
import { Arrow, ButtonLink, Container, Inline3D } from "../ui";

export function PricingSection() {
  return (
    <section id="tarifs" className="scroll-mt-24 py-24 sm:py-32">
      <Container>
        <div className="text-center">
          <Headline
            className="display text-[clamp(3rem,8vw,7.5rem)]"
            lines={[
              <>
                Des prix <Inline3D kind="flower" color="yellow" /> affichés.
              </>,
              "Zéro surprise.",
            ]}
          />
          <Reveal className="mx-auto mt-6 max-w-xl text-lg text-muted">
            Chaque projet fait l&apos;objet d&apos;un devis écrit à prix fixe. Payez en une fois ou étalez sur 12 mois.
          </Reveal>
        </div>

        <Reveal className="mt-14">
          <Pricing plans={plans} />
        </Reveal>

        <Reveal className="mt-4 flex flex-col items-start justify-between gap-6 rounded-[1.5rem] border-2 border-dashed border-ink/20 p-8 md:flex-row md:items-center">
          <div>
            <h3 className="text-2xl font-bold tracking-tight">Un projet sur mesure ?</h3>
            <p className="mt-2 max-w-2xl text-muted">
              Application métier, plateforme SaaS, digitalisation complète : décrivez-nous votre besoin et recevez une
              estimation détaillée sous 48 h.
            </p>
          </div>
          <ButtonLink href="/contact" variant="outline" className="shrink-0">
            Obtenir une estimation <Arrow />
          </ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}
