"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Logo } from "../logo";
import { ThemeToggle } from "./theme-toggle";
import { GlassLink } from "./ui";

const links = [
  { label: "Services", href: "#services" },
  { label: "Projets", href: "#projets" },
  { label: "Méthode", href: "#methode" },
  { label: "Tarifs", href: "#tarifs" },
];

export function StudioHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 pt-3 sm:pt-5">
      <div className="mx-auto w-full max-w-[78rem] px-4 sm:px-8">
        <div className="pointer-events-auto rounded-[2rem] glass-pill backdrop-blur-xl">
          <div className="grid h-16 grid-cols-[1fr_auto] items-center pr-2 pl-6 md:grid-cols-[1fr_auto_1fr]">
            <Logo light className="text-[1.4rem]" />
            <nav aria-label="Navigation principale" className="hidden md:block">
              {links.map((l) => (
                <a key={l.href} href={l.href} className="inline-flex h-11 items-center px-4 text-[15px] font-medium text-fg/70 transition-colors hover:text-fg">
                  {l.label}
                </a>
              ))}
            </nav>
            <div className="flex items-center gap-2 justify-self-end">
              <ThemeToggle />
              <GlassLink href="/contact" className="max-sm:hidden">
                Nous écrire
              </GlassLink>
              <button
                type="button"
                aria-expanded={open}
                aria-controls="studio-menu"
                aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
                onClick={() => setOpen((v) => !v)}
                className="relative grid size-12 place-items-center rounded-full bg-fg text-canvas md:hidden"
              >
                <span className={`absolute h-0.5 w-4 rounded bg-current transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-[3px]"}`} />
                <span className={`absolute h-0.5 w-4 rounded bg-current transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-[3px]"}`} />
              </button>
            </div>
          </div>
          {open && (
            <nav id="studio-menu" aria-label="Navigation mobile" className="border-t border-fg/10 px-6 pt-2 pb-5 md:hidden">
              {[...links, { label: "Questions", href: "#faq" }].map((l) => (
                <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block border-b border-fg/10 py-3.5 text-2xl font-semibold tracking-tight">
                  {l.label}
                </a>
              ))}
              <Link href="/contact" className="mt-5 flex h-12 items-center justify-center rounded-full bg-fg font-medium text-canvas">
                Nous écrire
              </Link>
            </nav>
          )}
        </div>
      </div>
    </header>
  );
}
