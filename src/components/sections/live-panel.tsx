import { liveCards } from "@/lib/content";
import { Wordmark } from "../logo";
import { CountUp, Headline, Reveal } from "../motion";
import { Sparkline } from "../sparkline";
import { Container, Inline3D, Panel, Tag } from "../ui";

const dot = { pink: "bg-pink", lime: "bg-lime", yellow: "bg-yellow" } as const;
const dotSoft = { pink: "bg-pink/40", lime: "bg-lime/40", yellow: "bg-yellow/60" } as const;

export function LivePanel() {
  return (
    <Panel tone="pink" className="py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-1/3 h-2/3 bg-[radial-gradient(ellipse_at_30%_60%,rgba(214,92,214,0.45),transparent_60%)] blur-2xl"
      />
      <Container className="relative">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <Headline
            className="display text-[clamp(3rem,7vw,6.5rem)]"
            lines={[
              "Pendant que",
              "vous dormez,",
              <>
                <Inline3D kind="bubbles" color="pink" />
                vos outils
              </>,
              "travaillent.",
            ]}
          />
          <Reveal className="max-w-lg text-lg text-ink/75 lg:justify-self-end">
            Vos sites, applications et outils internes tournent en continu : ils accueillent vos clients, prennent les
            commandes et automatisent les tâches répétitives. Voici à quoi ressemble une semaine type chez nos clients.
          </Reveal>
        </div>

        <div className="mt-16 grid gap-4 lg:grid-cols-3">
          {liveCards.map((card, i) => (
            <Reveal key={card.tag} delay={i * 0.12} className="rounded-[1.25rem] bg-white p-6 shadow-[0_20px_60px_rgba(150,40,150,0.12)]">
              <div className="flex items-center gap-2">
                <Wordmark className="text-xl" />
                <Tag tone={card.tone}>{card.tag}</Tag>
              </div>
              <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="display text-5xl sm:text-6xl">
                    <CountUp to={card.value} prefix={card.prefix} suffix={card.suffix} />
                  </p>
                  <p className="mt-2 font-semibold">{card.label}</p>
                </div>
                <Sparkline points={card.spark} tone={card.tone} />
              </div>
              <p className="mt-5 rounded-xl bg-paper px-4 py-3 font-mono text-[13px] leading-relaxed text-ink/70">{card.log}</p>
              <dl className="mt-5 grid grid-cols-3 gap-2">
                {card.stats.map((s) => (
                  <div key={s.label}>
                    <dt className="text-xs text-muted">{s.label}</dt>
                    <dd className="mt-1 text-xl font-bold tracking-tight">{s.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5 flex items-center gap-3 text-sm font-semibold">
                <span className={`grid size-5 place-items-center rounded-full ${dotSoft[card.tone]}`}>
                  <span className={`dot-blink size-2 rounded-full ${dot[card.tone]}`} />
                </span>
                {card.status}
              </p>
            </Reveal>
          ))}
        </div>
      </Container>
    </Panel>
  );
}
