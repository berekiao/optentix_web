import type { Metadata } from "next";
import { projects, serviceTitles } from "@/lib/content";
import { Headline, Reveal } from "@/components/motion";
import { ProjectCard } from "@/components/project-card";
import { Cta } from "@/components/sections/cta";
import { Container, Inline3D, Tag } from "@/components/ui";

export const metadata: Metadata = {
  title: "Réalisations",
  description: "Sites web, applications mobiles et outils de digitalisation conçus par Optentix, et leurs résultats.",
};

export default function RealisationsPage() {
  return (
    <>
      <section className="pt-36 pb-16 sm:pt-44">
        <Container>
          <Tag tone="lime">Réalisations</Tag>
          <Headline
            as="h1"
            onLoad
            className="display mt-8 text-[clamp(3.6rem,11vw,10rem)]"
            lines={[
              "Des produits",
              <>
                qui changent <Inline3D kind="cursor" color="violet" />
              </>,
              "le quotidien.",
            ]}
          />
          <Reveal className="mt-8 max-w-xl text-lg text-muted">
            Chaque projet commence par un objectif mesurable. Voici quelques-uns de ceux que nous avons atteints
            ensemble.
          </Reveal>
        </Container>
      </section>
      <section className="px-3 sm:px-6">
        <div className="rounded-[1.75rem] bg-lime py-6 sm:rounded-[2.25rem] sm:py-12">
          <Container>
            <div className="grid gap-x-4 gap-y-8 sm:gap-y-10 md:grid-cols-2">
              {projects.map((project, i) => (
                <Reveal key={project.slug} delay={(i % 2) * 0.1} className="flex flex-col gap-3">
                  <ProjectCard project={project} tall />
                  <div className="flex flex-wrap gap-2 px-1">
                    {serviceTitles(project.services).map((s) => (
                      <span key={s} className="rounded-full bg-ink px-3 py-1 text-xs font-semibold text-lime">
                        {s}
                      </span>
                    ))}
                  </div>
                </Reveal>
              ))}
            </div>
          </Container>
        </div>
      </section>
      <Cta />
    </>
  );
}
