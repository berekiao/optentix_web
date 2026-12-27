import { testimonials } from "@/lib/content";
import { Marquee } from "../marquee";
import { Headline } from "../motion";
import { Container, Inline3D } from "../ui";

type Testimonial = (typeof testimonials)[number];

export function Testimonials() {
  const half = Math.ceil(testimonials.length / 2);

  return (
    <section className="py-24 sm:py-32">
      <Container>
        <Headline
          className="display text-[clamp(3rem,7vw,6.5rem)]"
          lines={[
            <>
              Ils en parlent <Inline3D kind="braces" color="lime" />
            </>,
            "mieux que nous.",
          ]}
        />
      </Container>
      <div className="mt-14 space-y-4">
        <Marquee>
          {testimonials.slice(0, half).map((t) => (
            <TestimonialCard key={t.author} t={t} />
          ))}
        </Marquee>
        <Marquee reverse>
          {testimonials.slice(half).map((t) => (
            <TestimonialCard key={t.author} t={t} />
          ))}
        </Marquee>
      </div>
    </section>
  );
}

function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <figure className="mx-2 flex w-[21rem] shrink-0 flex-col rounded-[1.25rem] bg-white p-7 sm:w-[27rem]">
      <div className="flex items-baseline gap-3">
        <span className="display text-5xl whitespace-nowrap">{t.metric.value}</span>
        <span className="text-sm text-muted">{t.metric.label}</span>
      </div>
      <blockquote className="mt-5 flex-1 text-lg leading-snug tracking-tight text-ink/85">« {t.quote} »</blockquote>
      <figcaption className="mt-6 flex items-center gap-3 text-sm">
        <span className="grid size-9 place-items-center rounded-full bg-ink text-xs font-bold text-white">
          {t.author
            .split(" ")
            .map((w) => w[0])
            .join("")
            .slice(0, 2)}
        </span>
        <span>
          <span className="block font-semibold">{t.author}</span>
          <span className="text-muted">{t.role}</span>
        </span>
      </figcaption>
    </figure>
  );
}
