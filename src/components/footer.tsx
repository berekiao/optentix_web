import Link from "next/link";
import { cacheLife } from "next/cache";
import { projects, services } from "@/lib/content";
import { nav, site } from "@/lib/site";
import { LogoScene } from "./three";
import { Container } from "./ui";

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await getCurrentYear();

  return (
    <footer className="px-3 pb-3 sm:px-6 sm:pb-6">
      <div className="overflow-hidden rounded-[1.75rem] bg-ink text-white sm:rounded-[2.25rem]">
        <div className="relative h-[42vw] max-h-[30rem] min-h-48">
          <LogoScene word={site.name.toLowerCase()} className="absolute inset-0" />
        </div>

        <Container className="pb-10">
          <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-12 md:flex-row md:items-end">
            <p className="max-w-sm text-lg text-white/70">
              {site.name} conçoit, développe et fait grandir vos sites, applications et outils métiers.
            </p>
            <div className="flex flex-col gap-1 md:text-right">
              <a href={`mailto:${site.email}`} className="text-2xl font-bold tracking-tight hover:text-lime">
                {site.email}
              </a>
              <a href={site.phoneHref} className="text-white/60 hover:text-white">
                {site.phone}
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 py-12 md:grid-cols-4">
            <FooterColumn title="Navigation">
              {nav.map((item) => (
                <FooterLink key={item.href} href={item.href}>
                  {item.label}
                </FooterLink>
              ))}
              <FooterLink href="/contact">Contact</FooterLink>
            </FooterColumn>
            <FooterColumn title="Services">
              {services.map((s) => (
                <FooterLink key={s.slug} href={`/services/${s.slug}`}>
                  {s.title}
                </FooterLink>
              ))}
            </FooterColumn>
            <FooterColumn title="Projets">
              {projects.map((p) => (
                <FooterLink key={p.slug} href={`/realisations/${p.slug}`}>
                  {p.client}
                </FooterLink>
              ))}
            </FooterColumn>
            <FooterColumn title="Suivez-nous">
              {site.socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="text-white/85 hover:text-lime">
                  {s.label}
                </a>
              ))}
            </FooterColumn>
          </div>

          <div className="flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-white/55 sm:flex-row sm:justify-between">
            <p>
              © {year} {site.name}. Tous droits réservés.
            </p>
            <Link href="/mentions-legales" className="hover:text-white">
              Mentions légales & confidentialité
            </Link>
          </div>
        </Container>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-sm font-semibold text-white/50">{title}</p>
      <div className="mt-4 flex flex-col gap-3">{children}</div>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="text-white/85 hover:text-lime">
      {children}
    </Link>
  );
}
