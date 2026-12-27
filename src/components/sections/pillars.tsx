import Link from "next/link";
import { pillars } from "@/lib/content";
import { DotIcon } from "../dot-icon";
import { Headline, Reveal } from "../motion";
import { Container, Inline3D } from "../ui";

export function Pillars() {
  return (
    <section className="py-24 sm:py-36">
      <Container>
        <div className="text-center">
          <Headline
            className="display mx-auto text-[clamp(3rem,8.5vw,8.5rem)]"
            lines={[
              "De l'idée",
              <>
                <Inline3D kind="code" color="sky" /> au produit
              </>,
              "qui tourne vraiment.",
            ]}
          />
          <Reveal className="mx-auto mt-8 max-w-xl text-lg text-muted">
            Trop de projets digitaux s&apos;arrêtent au prototype ou au site oublié. Nous concevons, développons et
            faisons vivre des produits qui servent votre activité chaque jour.
          </Reveal>
        </div>

        <Reveal className="mt-16 grid rounded-[1.5rem] bg-white p-3 md:grid-cols-3">
          {pillars.map((p, i) => (
            <div key={p.title} className={`p-6 sm:p-8 ${i > 0 ? "border-t border-line md:border-t-0 md:border-l" : ""}`}>
              <DotIcon tone={p.dots} />
              <h3 className="mt-16 text-2xl font-bold tracking-tight">{p.title}</h3>
              <p className="mt-3 text-muted">{p.text}</p>
            </div>
          ))}
        </Reveal>

        <Reveal className="mt-10 text-center text-muted">
          Un projet en tête ?{" "}
          <Link href="/contact" className="font-semibold text-ink underline decoration-2 underline-offset-4 hover:decoration-violet">
            Parlons-en en 30 minutes, gratuitement
          </Link>
        </Reveal>
      </Container>
    </section>
  );
}
