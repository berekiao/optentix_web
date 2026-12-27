import { faqs } from "@/lib/content";
import { site } from "@/lib/site";
import { Headline, Reveal } from "../motion";
import { Arrow, ButtonLink, Container } from "../ui";

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-24 px-3 sm:px-6">
      <div className="rounded-[1.75rem] bg-white py-20 sm:rounded-[2.25rem] sm:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Headline className="display text-[clamp(3rem,6.5vw,6rem)]" lines={["Vos", "questions."]} />
              <Reveal className="mt-6 max-w-sm text-lg text-muted">
                Une autre question ? Posez-la directement à {site.founder.firstName} lors d&apos;un appel gratuit.
              </Reveal>
              <Reveal className="mt-8">
                <ButtonLink href="/contact">
                  Réserver un appel <Arrow />
                </ButtonLink>
              </Reveal>
            </div>
            <Reveal className="lg:col-span-7">
              {faqs.map((item, i) => (
                <details key={item.q} className="group border-b border-line" open={i === 0}>
                  <summary className="flex cursor-pointer items-center justify-between gap-6 py-6 text-xl font-bold tracking-tight">
                    {item.q}
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-paper transition-all duration-300 group-open:rotate-45 group-open:bg-lime">
                      <svg viewBox="0 0 16 16" className="size-4" fill="none" aria-hidden="true">
                        <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                      </svg>
                    </span>
                  </summary>
                  <p className="max-w-2xl pb-7 text-lg text-muted">{item.a}</p>
                </details>
              ))}
            </Reveal>
          </div>
        </Container>
      </div>
    </section>
  );
}
