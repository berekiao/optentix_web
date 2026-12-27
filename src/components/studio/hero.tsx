import Link from "next/link";
import type { ReactNode } from "react";
import { bookingHref } from "@/lib/site";
import { Reveal } from "../motion";
import { Focus } from "./focus";
import { AgriPoster, LumiPoster, TransLogPoster } from "./posters";
import { LayersScene } from "./scenes-lazy";
import { GlassLink, PrimaryLink, Wrap } from "./ui";

const beams = [
  { left: "2%", rotate: "-34deg", delay: "0s" },
  { left: "15%", rotate: "-36deg", delay: "-4s" },
  { left: "29%", rotate: "-38deg", delay: "-7s" },
];

function Tile({ href, name, className = "", children }: { href: string; name: string; className?: string; children: ReactNode }) {
  return (
    <Link href={href} className={`group relative block overflow-hidden rounded-[1.6rem] border border-fg/12 ${className}`}>
      <div className="absolute inset-0 transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]">{children}</div>
      <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/75 to-transparent px-5 pt-14 pb-4 font-medium tracking-tight text-white">{name}</span>
    </Link>
  );
}

export function StudioHero() {
  return (
    <section className="relative overflow-hidden pt-32 sm:pt-36">
      <div aria-hidden="true" className="absolute inset-0">
        <div className="mesh-lines absolute inset-x-0 top-0 h-[44rem] bg-[size:9rem_9rem] bg-[position:center_top] [mask-image:radial-gradient(70%_80%_at_50%_10%,black,transparent)]" />
        {beams.map((b) => (
          <span key={b.left} className="beam" style={{ left: b.left, rotate: b.rotate, animationDelay: b.delay }} />
        ))}
      </div>

      <Wrap className="relative">
        <div className="text-center">
          <Focus
            as="h1"
            text="Nous codons ce que vous imaginez."
            immediate
            delay={100}
            className="mx-auto max-w-[13ch] text-[clamp(2.7rem,6.2vw,5.1rem)] leading-[1] font-semibold tracking-[-0.05em] text-balance"
          />
          <Reveal delay={0.5} y={20}>
            <p className="mx-auto mt-5 max-w-lg text-lg text-pretty text-fg/65">
              Sites web, applications mobiles et outils métiers, du premier atelier à la mise en ligne.
            </p>
            <PrimaryLink href={bookingHref} className="mt-7">
              Réserver un appel
            </PrimaryLink>
          </Reveal>
        </div>

        <Reveal
          delay={0.7}
          y={60}
          className="mt-10 grid auto-rows-[13rem] grid-cols-2 gap-3 lg:h-[40rem] lg:auto-rows-auto lg:grid-cols-[1fr_1.95fr_1fr] lg:grid-rows-[7.5rem_9.5rem_1fr]"
        >
          <div className="glass relative col-span-2 row-span-2 overflow-hidden rounded-[1.6rem] lg:col-span-1 lg:col-start-2 lg:row-span-3 lg:row-start-1">
            <LayersScene className="absolute inset-0" />
          </div>
          <Tile href="/realisations/maison-lumi" name="Maison Lumi" className="lg:col-start-1 lg:row-span-2 lg:row-start-1">
            <LumiPoster />
          </Tile>
          <Tile href="/realisations/translog" name="TransLog" className="row-span-2 lg:col-start-3 lg:row-start-2">
            <TransLogPoster />
          </Tile>
          <Tile href="/realisations/agri-connect" name="Agri Connect" className="lg:col-start-1 lg:row-start-3">
            <AgriPoster />
          </Tile>
          <div className="glass col-span-2 grid place-items-center rounded-[1.6rem] max-lg:hidden lg:col-span-1 lg:col-start-3 lg:row-start-1">
            <GlassLink href="/realisations">Tous nos projets</GlassLink>
          </div>
        </Reveal>
      </Wrap>
    </section>
  );
}
