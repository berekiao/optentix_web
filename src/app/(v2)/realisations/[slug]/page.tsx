import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, getService, projects } from "@/lib/content";
import { Headline, Reveal } from "@/components/motion";
import { ProjectCard } from "@/components/project-card";
import { ProjectVisual } from "@/components/project-visual";
import { Cta } from "@/components/sections/cta";
import { Container, Tag } from "@/components/ui";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/realisations/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return { title: `${project.client} — ${project.sector}`, description: project.summary };
}

const kindLabel = { web: "Web", mobile: "Mobile", "web+mobile": "Web & mobile" } as const;
const resultTones = ["bg-lime", "bg-pink", "bg-sky"];

export default async function ProjectPage({ params }: PageProps<"/realisations/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const others = projects.filter((p) => p.slug !== project.slug).slice(0, 2);

  return (
    <>
      <section className="pt-36 pb-12 sm:pt-44">
        <Container>
          <Link href="/realisations" className="text-sm font-semibold text-muted hover:text-ink">
            ← Toutes les réalisations
          </Link>
          <div className="mt-8 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <Tag tone="lime">{project.sector}</Tag>
              <Headline as="h1" onLoad className="display mt-6 text-[clamp(3.6rem,11vw,10rem)]" lines={[project.client]} />
              <Reveal className="mt-6 max-w-2xl text-xl text-muted">{project.summary}</Reveal>
            </div>
            <dl className="grid shrink-0 grid-cols-3 gap-8 rounded-2xl bg-white p-6 text-sm">
              <Meta label="Année" value={String(project.year)} />
              <Meta label="Support" value={kindLabel[project.kind]} />
              <Meta label="Secteur" value={project.sector} />
            </dl>
          </div>
        </Container>
      </section>

      <section className="px-3 sm:px-6">
        <Reveal>
          <ProjectVisual project={project} className="aspect-[4/3] rounded-[1.75rem] sm:aspect-[16/8] sm:rounded-[2.25rem]" />
        </Reveal>
      </section>

      <section className="py-16">
        <Container>
          <div className="grid gap-4 sm:grid-cols-3">
            {project.results.map((r, i) => (
              <Reveal key={r.label} delay={i * 0.1} className={`rounded-[1.5rem] p-8 ${resultTones[i % 3]}`}>
                <p className="display text-7xl">{r.value}</p>
                <p className="mt-3 font-semibold text-ink/75">{r.label}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="pb-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs tracking-wider text-muted uppercase">Services</p>
              <ul className="mt-4 space-y-2">
                {project.services.map((s) => (
                  <li key={s}>
                    <Link href={`/services/${s}`} className="text-lg font-semibold hover:text-violet">
                      {getService(s)?.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-16 lg:col-span-8">
              <Reveal>
                <h2 className="display text-6xl">Le défi</h2>
                <p className="mt-5 text-xl text-muted">{project.challenge}</p>
              </Reveal>
              <Reveal>
                <h2 className="display text-6xl">Notre réponse</h2>
                <ul className="mt-6 divide-y divide-line border-y border-line">
                  {project.solution.map((s, i) => (
                    <li key={s} className="flex gap-5 py-4 text-lg">
                      <span className="display w-8 text-2xl text-ink/25">0{i + 1}</span>
                      {s}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal as="figure" className="rounded-[1.5rem] bg-ink p-10 text-white">
                <blockquote className="text-3xl leading-tight font-bold tracking-tight">« {project.testimonial.quote} »</blockquote>
                <figcaption className="mt-8 text-white/65">
                  <span className="font-semibold text-white">{project.testimonial.author}</span> · {project.testimonial.role}
                </figcaption>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      <section className="px-3 sm:px-6">
        <div className="rounded-[1.75rem] bg-sky py-16 sm:rounded-[2.25rem] sm:py-20">
          <Container>
            <h2 className="display text-6xl">Autres projets</h2>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {others.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
          </Container>
        </div>
      </section>

      <Cta />
    </>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="font-mono text-[11px] tracking-wider text-muted uppercase">{label}</dt>
      <dd className="mt-1 font-semibold">{value}</dd>
    </div>
  );
}
