import Link from "next/link";
import { cacheLife } from "next/cache";
import { faqs, services } from "@/lib/content";
import { calLink, site } from "@/lib/site";
import { nbsp } from "@/lib/text";
import { Wordmark } from "../logo";
import { Reveal } from "../motion";
import { Booking } from "./booking";
import { Focus } from "./focus";
import { PrimaryLink, Wrap } from "./ui";

export function StudioFaq() {
  return (
    <section id="faq" className="-scroll-mt-10 pt-32 sm:pt-44">
      <Wrap className="grid gap-10 lg:grid-cols-[1fr_1.5fr]">
        <Focus
          text="Avant de nous appeler"
          className="max-w-[9ch] text-[clamp(2.1rem,4.6vw,3.9rem)] leading-[1.04] font-semibold tracking-[-0.045em] max-lg:max-w-none"
        />
        <Reveal>
          {faqs.map((item) => (
            <details key={item.q} name="faq" className="group border-t border-fg/12 last:border-b">
              <summary className="flex min-h-16 cursor-pointer items-center justify-between gap-6 py-4 text-lg font-medium tracking-[-0.02em]">
                {nbsp(item.q)}
                <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-4 shrink-0 transition-transform duration-300 group-open:rotate-45">
                  <path d="M8 2.5v11M2.5 8h11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </summary>
              <p className="max-w-2xl pb-6 text-fg/65">{nbsp(item.a)}</p>
            </details>
          ))}
        </Reveal>
      </Wrap>
    </section>
  );
}

export function StudioCta() {
  return (
    <section className="pt-32 sm:pt-44">
      <Wrap>
        <div id="rendez-vous" className={`glass grid scroll-mt-26 gap-10 rounded-[1.8rem] p-4 sm:p-8 ${calLink ? "xl:grid-cols-[19rem_1fr] xl:gap-8" : "sm:py-24"}`}>
          <div className={`flex flex-col px-3 pt-6 sm:px-4 ${calLink ? "items-start" : "items-center pb-6 text-center"}`}>
            <Focus text="On regarde votre projet de près ?" className="max-w-[12ch] text-[clamp(2.3rem,3.6vw,3.2rem)] leading-[1.03] font-semibold tracking-[-0.05em] text-balance" />
            <p className="mt-5 max-w-sm text-lg text-fg/65">
              Trente minutes d&apos;échange, une estimation écrite, et vous décidez ensuite. Même si vous ne travaillez pas avec nous.
            </p>
            {!calLink && (
              <PrimaryLink href="/contact" className="mt-8">
                Réserver un appel
              </PrimaryLink>
            )}
            <div className={calLink ? "mt-6 xl:mt-auto xl:pt-10" : "mt-4"}>
              {calLink && <p className="text-fg/55">Aucun créneau ne vous convient ?</p>}
              <a href={`mailto:${site.email}`} className="inline-flex h-11 items-center text-fg/80 underline decoration-fg/25 underline-offset-4 hover:text-fg">
                {site.email}
              </a>
            </div>
          </div>
          {calLink && <Booking calLink={calLink} />}
        </div>
      </Wrap>
    </section>
  );
}

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

const link = "flex min-h-9 items-center text-fg/60 transition-colors hover:text-fg";

export async function StudioFooter() {
  const year = await getCurrentYear();
  return (
    <footer className="pt-28 pb-10 sm:pt-36">
      <Wrap>
        <div className="grid gap-12 md:grid-cols-[2fr_1fr_1fr_1fr]">
          <div>
            <Wordmark light className="text-[clamp(2.6rem,4.6vw,3.8rem)]" />
            <p className="mt-6 max-w-xs text-fg/60">{site.tagline}</p>
          </div>
          <nav aria-label="Services">
            <p className="mb-2 font-medium">Services</p>
            {services.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className={link}>
                {s.title}
              </Link>
            ))}
          </nav>
          <nav aria-label="Studio">
            <p className="mb-2 font-medium">Studio</p>
            <Link href="/realisations" className={link}>Projets</Link>
            <a href="#methode" className={link}>Méthode</a>
            <a href="#tarifs" className={link}>Tarifs</a>
            <Link href="/contact" className={link}>Contact</Link>
          </nav>
          <nav aria-label="Réseaux">
            <p className="mb-2 font-medium">Nous suivre</p>
            {site.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className={link}>
                {s.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="mt-16 flex flex-col justify-between gap-2 border-t border-fg/12 pt-6 text-[15px] text-fg/55 sm:flex-row">
          <p>© {year} {site.name}</p>
          <Link href="/mentions-legales" className="hover:text-fg">
            Mentions légales et confidentialité
          </Link>
        </div>
      </Wrap>
    </footer>
  );
}
