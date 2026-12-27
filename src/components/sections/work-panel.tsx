import Link from "next/link";
import { projects } from "@/lib/content";
import { Headline, Reveal } from "../motion";
import { ProjectCard } from "../project-card";
import { Arrow, Container, Panel, Tag } from "../ui";

export function WorkPanel() {
  const featured = projects[0];
  return (
    <div id="realisations" className="scroll-mt-24">
      <Panel tone="lime" className="py-20 sm:py-28">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1fr_2fr]">
            <div>
              <Tag tone="lime">Réalisations</Tag>
            </div>
            <div>
              <Headline
                className="display text-[clamp(3rem,7vw,6.5rem)]"
                lines={["Des projets", "qui changent", "la donne."]}
              />
              <Reveal className="mt-6 max-w-xl text-lg text-ink/75">
                Santé, commerce, logistique, agriculture : chaque projet commence par un objectif mesurable et se termine
                par des résultats concrets.
              </Reveal>
            </div>
          </div>

          <div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 0.1}>
                <ProjectCard project={p} />
              </Reveal>
            ))}
            <Reveal delay={0.1}>
              <Link
                href={`/realisations/${featured.slug}`}
                className="group flex h-full flex-col justify-between rounded-[1.25rem] bg-ink p-8 text-white"
              >
                <p className="display text-7xl text-lime">{featured.headline.value}</p>
                <p className="mt-10 text-2xl leading-snug font-bold tracking-tight">
                  {featured.headline.label} pour {featured.client}, en moins d&apos;un an.{" "}
                  <span className="underline decoration-2 underline-offset-4 group-hover:decoration-lime">
                    Lire l&apos;étude de cas
                  </span>
                </p>
              </Link>
            </Reveal>
            <Reveal delay={0.2}>
              <Link
                href="/realisations"
                className="group flex h-full min-h-56 flex-col justify-between rounded-[1.25rem] border-2 border-dashed border-ink/25 p-8 transition-colors hover:bg-white/40"
              >
                <span className="grid size-12 place-items-center rounded-full bg-ink text-white transition-transform group-hover:rotate-[-45deg]">
                  <Arrow />
                </span>
                <span className="display text-5xl">Tous nos projets</span>
              </Link>
            </Reveal>
          </div>
        </Container>
      </Panel>
    </div>
  );
}
