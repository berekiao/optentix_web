import { site } from "@/lib/site";
import { Headline, Reveal } from "../motion";
import { Arrow, ButtonLink, Container } from "../ui";

export function Cta() {
  return (
    <section className="py-24 text-center sm:py-36">
      <Container>
        <Headline
          className="display text-[clamp(3.4rem,10vw,10rem)]"
          lines={["Arrêtez d'attendre.", "Lancez votre projet."]}
        />
        <Reveal className="mx-auto mt-8 max-w-lg text-lg text-muted">
          30 minutes pour comprendre votre besoin et vous dire honnêtement comment nous pouvons vous aider. Vous repartez
          avec une estimation, même si vous ne travaillez pas avec nous.
        </Reveal>
        <Reveal className="mx-auto mt-12 max-w-xl rounded-[1.5rem] bg-white p-6 sm:p-8">
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/contact" className="flex-1">
              Réserver un appel gratuit <Arrow />
            </ButtonLink>
            <ButtonLink href={`mailto:${site.email}`} variant="outline" className="flex-1">
              {site.email}
            </ButtonLink>
          </div>
          <p className="mt-5 font-mono text-xs tracking-wider text-muted uppercase">
            Devis gratuit · Prix fixe · Réponse sous 24 h
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
