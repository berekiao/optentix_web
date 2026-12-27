import Link from "next/link";
import { clients } from "@/lib/content";
import { Headline, Reveal } from "../motion";
import { Marquee } from "../marquee";
import { HeroScene } from "../three";
import { Arrow, ButtonLink } from "../ui";

export function Hero() {
  return (
    <section className="px-3 pt-24 sm:px-6">
      <div className="relative isolate flex min-h-[max(40rem,calc(100svh-7.5rem))] flex-col items-center justify-center overflow-hidden rounded-[1.75rem] bg-ink text-white sm:rounded-[2.25rem]">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <div className="absolute -top-1/4 -left-1/4 size-[70%] rounded-full bg-[radial-gradient(circle,rgba(143,123,255,0.45),transparent_62%)] blur-2xl" />
          <div className="absolute -right-1/4 -bottom-1/3 size-[75%] rounded-full bg-[radial-gradient(circle,rgba(255,184,252,0.32),transparent_62%)] blur-2xl" />
          <div className="absolute top-1/3 left-1/3 size-[40%] rounded-full bg-[radial-gradient(circle,rgba(212,248,106,0.14),transparent_65%)] blur-2xl" />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />
        </div>

        <HeroScene className="absolute inset-0" />

        <div className="pointer-events-none relative z-10 flex flex-col items-center px-5 py-28 text-center">
          <Headline
            as="h1"
            onLoad
            delay={0.15}
            className="display text-[clamp(3.4rem,10.5vw,9.75rem)] drop-shadow-[0_4px_30px_rgba(0,0,0,0.25)]"
            lines={["Nous codons", "ce que vous", "imaginez."]}
          />
          <Reveal delay={0.6} y={24} className="pointer-events-auto mt-8 flex flex-col items-center">
            <p className="max-w-md text-lg text-pretty text-white/85">
              Sites web, applications mobiles et outils métiers conçus et développés par une équipe qui vous répond.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <ButtonLink href="/contact" variant="light">
                Démarrer un projet <Arrow />
              </ButtonLink>
              <ButtonLink href="/#tarifs" variant="outline-light">
                Voir les tarifs
              </ButtonLink>
            </div>
            <Link href="/realisations" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white/90 hover:text-white">
              <svg viewBox="0 0 12 12" className="size-3" aria-hidden="true">
                <path d="M2 1.5v9l8-4.5-8-4.5Z" fill="currentColor" />
              </svg>
              Découvrir nos réalisations
            </Link>
          </Reveal>
        </div>

        <Reveal delay={1.1} y={20} className="absolute bottom-5 left-5 z-10 hidden w-[22rem] md:block">
          <Link
            href="/realisations/agri-connect"
            className="group flex items-center gap-4 rounded-2xl bg-white p-3 pr-4 text-ink shadow-2xl transition-transform hover:-translate-y-0.5"
          >
            <span className="grid size-14 shrink-0 place-items-center rounded-xl bg-lime display text-xl">12k</span>
            <span className="text-sm leading-snug">
              <span className="block font-mono text-[11px] tracking-wider text-muted uppercase">Nouveau</span>
              <span className="font-semibold">Agri Connect dépasse les 12 000 téléchargements.</span>
            </span>
            <Arrow className="shrink-0 -rotate-45" />
          </Link>
        </Reveal>
      </div>

      <div className="mx-auto max-w-[82rem] pt-10 pb-6 text-center">
        <p className="text-sm font-semibold text-ink/70">Ils nous font confiance pour leurs projets digitaux</p>
        <Marquee className="mt-5" repeat={2}>
          {clients.map((c, i) => (
            <span
              key={c}
              className="mx-2 inline-flex items-center gap-3 rounded-2xl border-2 border-dashed border-ink/15 px-7 py-4 text-2xl font-bold tracking-[-0.04em] whitespace-nowrap text-ink/45"
            >
              <span
                aria-hidden="true"
                className={`size-5 rounded-full ${["bg-sky", "bg-pink", "bg-lime", "bg-yellow"][i % 4]}`}
              />
              {c}
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
