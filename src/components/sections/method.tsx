import { steps } from "@/lib/content";
import { Headline, Parallax, Reveal } from "../motion";
import { StackScene } from "../three";
import { Container } from "../ui";

const word = "display text-[clamp(4.5rem,13vw,11rem)]";

export function Method() {
  return (
    <section id="methode" className="scroll-mt-24 overflow-hidden pt-24 pb-24 sm:pt-32 sm:pb-32">
      <Container>
        <div className="relative min-h-[46rem] sm:min-h-[60rem]">
          <StackScene className="absolute inset-x-[-10%] -inset-y-[14%] sm:inset-x-[8%]" />
          <div className="pointer-events-none relative z-10 flex min-h-[46rem] flex-col justify-between sm:min-h-[60rem]">
            <Parallax speed={30}>
              <Headline className={word} lines={["Une"]} />
            </Parallax>
            <Parallax speed={-20} className="self-end">
              <Headline className={word} lines={["méthode"]} />
            </Parallax>
            <Parallax speed={25}>
              <Headline className={word} lines={["quatre"]} />
            </Parallax>
            <Parallax speed={-15} className="self-end">
              <Headline className={word} lines={["étapes"]} />
            </Parallax>
          </div>
        </div>

        <Reveal className="relative z-10 mt-16 grid gap-px overflow-hidden rounded-[1.5rem] bg-line sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <div key={s.number} className="bg-white p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <span className="display text-5xl text-ink/15">{s.number}</span>
                <span className="rounded-full bg-paper px-3 py-1 font-mono text-[11px] tracking-wider text-muted uppercase">
                  {s.when}
                </span>
              </div>
              <h3 className="mt-10 text-2xl font-bold tracking-tight">{s.title}</h3>
              <p className="mt-3 text-muted">{s.text}</p>
            </div>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
