import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getService, projects, services } from "@/lib/content";
import { formatPrice } from "@/lib/site";
import { Headline, Reveal } from "@/components/motion";
import { ProjectCard } from "@/components/project-card";
import { Cta } from "@/components/sections/cta";
import { Faq } from "@/components/sections/faq";
import { SingleScene } from "@/components/three";
import type { ColorName, ShapeKind } from "@/components/three/shapes";
import { Arrow, ButtonLink, Container, Tag } from "@/components/ui";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return { title: service.title, description: service.short };
}

const visuals: Record<string, { kind: ShapeKind; color: ColorName }> = {
  "sites-web": { kind: "code", color: "sky" },
  "applications-mobiles": { kind: "phone", color: "pink" },
  "ux-ui-design": { kind: "cursor", color: "violet" },
  "applications-web": { kind: "braces", color: "lime" },
  digitalisation: { kind: "flower", color: "yellow" },
  maintenance: { kind: "ring", color: "pink" },
};

const chipTones = ["bg-sky", "bg-pink", "bg-lime", "bg-yellow"];

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = projects.filter((p) => p.services.includes(service.slug)).slice(0, 2);
  const visual = visuals[service.slug] ?? visuals["sites-web"];

  return (
    <>
      <section className="pt-36 pb-16 sm:pt-44">
        <Container>
          <Link href="/#services" className="text-sm font-semibold text-muted hover:text-ink">
            ← Tous les services
          </Link>
          <div className="mt-8 grid gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Tag tone="sky">Service {service.number}</Tag>
              <Headline
                as="h1"
                onLoad
                className="display mt-6 text-[clamp(3.4rem,8vw,7.5rem)] text-balance"
                lines={[service.title]}
              />
              <Reveal className="mt-6 max-w-2xl text-xl text-pretty text-muted">{service.intro}</Reveal>
            </div>
            <Reveal className="relative lg:col-span-5">
              <div className="relative overflow-hidden rounded-[1.75rem] bg-ink p-8 text-white">
                <SingleScene kind={visual.kind} color={visual.color} className="absolute -top-8 -right-8 size-56" />
                <p className="relative text-sm text-white/60">À partir de</p>
                <p className="display relative mt-2 text-8xl">
                  {formatPrice(service.priceFrom)}
                  <span className="font-sans text-lg font-normal text-white/60 normal-case">{service.priceSuffix}</span>
                </p>
                <p className="mt-4 font-mono text-xs tracking-wider text-lime uppercase">{service.duration}</p>
                <p className="mt-6 border-t border-white/10 pt-6 text-sm text-white/70">
                  Prix fixe confirmé par devis écrit après un premier appel gratuit.
                </p>
                <ButtonLink href="/contact" variant="light" className="mt-6 w-full">
                  Demander un devis <Arrow />
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="px-3 sm:px-6">
        <div className="rounded-[1.75rem] bg-white py-16 sm:rounded-[2.25rem] sm:py-24">
          <Container>
            <div className="grid gap-14 lg:grid-cols-2">
              <Reveal>
                <h2 className="display text-6xl">Ce qui est inclus</h2>
                <ul className="mt-8 divide-y divide-line border-y border-line">
                  {service.includes.map((item, i) => (
                    <li key={item} className="flex gap-5 py-4 text-lg">
                      <span className="display w-8 text-2xl text-ink/25">{String(i + 1).padStart(2, "0")}</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={0.1}>
                <h2 className="display text-6xl">Ce que vous recevez</h2>
                <div className="mt-8 grid grid-cols-2 gap-3">
                  {service.deliverables.map((d, i) => (
                    <div key={d} className={`flex min-h-32 items-end rounded-2xl p-5 text-lg font-bold tracking-tight ${chipTones[i % 4]}`}>
                      {d}
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </Container>
        </div>
      </section>

      {related.length > 0 && (
        <section className="py-24">
          <Container>
            <h2 className="display text-6xl">Projets réalisés</h2>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {related.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
          </Container>
        </section>
      )}

      <div className={related.length > 0 ? "" : "pt-24"}>
        <Faq />
      </div>
      <Cta />
    </>
  );
}
