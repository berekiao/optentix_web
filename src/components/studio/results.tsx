import { projects } from "@/lib/content";
import { CountUp, Reveal } from "../motion";
import { SectionHead, Wrap } from "./ui";

const figures = [
  { slug: "kora-sante", prefix: "+", to: 62, suffix: " %" },
  { slug: "translog", prefix: "−", to: 45, suffix: " %" },
  { slug: "agri-connect", prefix: "", to: 3, suffix: "×" },
];

export function StudioResults() {
  return (
    <section className="pt-32 sm:pt-44">
      <Wrap>
        <SectionHead title="Ce que ça change, en chiffres" />
        <div className="mt-14 grid gap-3 md:grid-cols-3">
          {figures.map((f, i) => {
            const project = projects.find((p) => p.slug === f.slug)!;
            return (
              <Reveal key={f.slug} delay={i * 0.1}>
                <div className="glass relative overflow-hidden rounded-[1.8rem] px-6 py-14 text-center sm:py-20">
                  <div aria-hidden="true" className="mesh-lines absolute inset-0 bg-[size:4.6rem_4.6rem] bg-center [mask-image:radial-gradient(75%_75%_at_50%_50%,black,transparent)]" />
                  <p className="relative text-[clamp(5rem,9vw,7.5rem)] leading-[0.8] font-semibold tracking-[-0.06em]">
                    <CountUp to={f.to} prefix={f.prefix} suffix={f.suffix} className="bg-linear-to-b from-fg from-25% to-fg/5 to-95% bg-clip-text px-2 text-transparent" />
                  </p>
                  <p className="relative text-2xl font-semibold tracking-[-0.035em]">{project.headline.label}</p>
                  <p className="relative mt-2 text-fg/60">pour {project.client}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Wrap>
    </section>
  );
}
