import Link from "next/link";
import type { ReactNode } from "react";
import { getProject } from "@/lib/content";
import { Reveal } from "../motion";
import { AgriScreen, KoraScreen, LumiScreen, TransLogScreen } from "./screens";
import { GlassLink, SectionHead, Wrap } from "./ui";

const kinds = { web: "Web", mobile: "Mobile", "web+mobile": "Web et mobile" } as const;

const pieces: { slug: string; screen: ReactNode; className: string }[] = [
  { slug: "translog", screen: <TransLogScreen />, className: "h-[21rem] sm:h-[34rem] lg:col-span-7" },
  { slug: "agri-connect", screen: <AgriScreen />, className: "h-[34rem] lg:col-span-5" },
  { slug: "kora-sante", screen: <KoraScreen />, className: "h-[30rem] sm:h-[38rem] lg:col-span-5" },
  { slug: "maison-lumi", screen: <LumiScreen />, className: "h-[21rem] sm:h-[38rem] lg:col-span-7" },
];

export function StudioWork() {
  return (
    <section id="projets" className="-scroll-mt-10 pt-32 sm:pt-44">
      <Wrap>
        <SectionHead title="Des produits qui servent tous les jours">
          <GlassLink href="/realisations" className="mt-2">
            Voir tous les projets
          </GlassLink>
        </SectionHead>
        <div className="mt-14 grid gap-3 lg:grid-cols-12">
          {pieces.map(({ slug, screen, className }) => {
            const project = getProject(slug)!;
            return (
              <Reveal key={slug} y={70} className={className}>
                <Link href={`/realisations/${slug}`} className="group relative block size-full overflow-hidden rounded-[1.8rem] border border-fg/12">
                  <div className="absolute inset-0 transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]">{screen}</div>
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-linear-to-t text-white from-black/95 via-black/65 to-transparent px-6 pt-20 pb-5">
                    <div>
                      <h3 className="text-xl font-semibold tracking-[-0.03em]">{project.client}</h3>
                      <p className="text-[15px] text-white/70">
                        {project.sector}, {kinds[project.kind].toLowerCase()}
                      </p>
                    </div>
                    <p className="text-right">
                      <span className="block text-2xl font-semibold tracking-[-0.04em] whitespace-nowrap">{project.headline.value}</span>
                      <span className="text-[15px] text-white/70">{project.headline.label}</span>
                    </p>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </Wrap>
    </section>
  );
}
