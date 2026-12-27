import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { Headline, Reveal } from "@/components/motion";
import { Container, Inline3D, Tag } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Parlez-nous de votre projet de site web, d'application mobile ou de digitalisation. Réponse sous 24 h.",
};

const nextSteps = [
  "Nous lisons votre demande et revenons vers vous sous 24 h ouvrées.",
  "Un appel de 30 minutes pour comprendre votre projet et vos objectifs.",
  "Vous recevez une proposition écrite à prix fixe et un planning.",
];

export default function ContactPage() {
  return (
    <section className="pt-36 pb-24 sm:pt-44 sm:pb-32">
      <Container>
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Tag tone="pink">Contact</Tag>
            <Headline
              as="h1"
              onLoad
              className="display mt-6 text-[clamp(3.4rem,6vw,5.75rem)]"
              lines={[
                "Parlons de",
                <>
                  votre projet <Inline3D kind="phone" color="pink" />
                </>,
              ]}
            />
            <Reveal className="mt-6 text-lg text-muted">
              Racontez-nous ce que vous voulez construire. Même si votre idée n&apos;est pas encore claire, c&apos;est
              justement notre travail de vous aider à la préciser.
            </Reveal>

            <Reveal as="ol" className="mt-12 space-y-5">
              {nextSteps.map((step, i) => (
                <li key={step} className="flex gap-4">
                  <span className="display grid size-10 shrink-0 place-items-center rounded-full bg-ink text-lg text-lime">
                    {i + 1}
                  </span>
                  <p className="pt-2">{step}</p>
                </li>
              ))}
            </Reveal>

            <Reveal className="mt-12 space-y-4 rounded-2xl bg-white p-6">
              <ContactLine label="Email" value={site.email} href={`mailto:${site.email}`} />
              <ContactLine label="Téléphone" value={site.phone} href={site.phoneHref} />
              <ContactLine label="Où" value={site.location} />
            </Reveal>
          </div>

          <Reveal delay={0.15} className="relative lg:col-span-7">
            <ContactForm />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function ContactLine({ label, value, href }: { label: string; value: string; href?: string }) {
  return (
    <div className="flex justify-between gap-6 text-sm">
      <span className="font-mono text-xs tracking-wider text-muted uppercase">{label}</span>
      {href ? (
        <a href={href} className="font-semibold hover:text-violet">
          {value}
        </a>
      ) : (
        <span className="font-semibold">{value}</span>
      )}
    </div>
  );
}
