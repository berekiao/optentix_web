"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { nav } from "@/lib/site";
import { Logo } from "./logo";
import { Arrow, ButtonLink } from "./ui";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <div className="mx-auto flex h-24 w-full items-center justify-between gap-4 px-4 sm:px-8 lg:px-12">
        <div
          className={`pointer-events-auto flex items-center gap-6 rounded-full py-2 pr-2 pl-5 transition-all duration-500 ${
            scrolled || open ? "bg-white/85 shadow-[0_8px_30px_rgba(0,0,0,0.06)] backdrop-blur-xl" : "bg-transparent"
          }`}
        >
          <Logo />
          <nav aria-label="Navigation principale" className="hidden items-center lg:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-3.5 py-2 text-[15px] font-medium text-ink/70 transition-colors hover:bg-ink/5 hover:text-ink"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="pointer-events-auto flex items-center gap-2">
          <div className="hidden md:block">
            <ButtonLink href="/realisations" variant="outline" className="py-3!">
              Nos projets
            </ButtonLink>
          </div>
          <div className="hidden sm:block">
            <ButtonLink href="/contact" className="py-3! ring-1 ring-white/15">
              Démarrer un projet <Arrow />
            </ButtonLink>
          </div>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            className="grid size-12 place-items-center rounded-full bg-ink text-white lg:hidden"
          >
            <span className="relative block h-3 w-4">
              <span
                className={`absolute left-0 h-0.5 w-4 rounded bg-current transition-all duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`}
              />
              <span
                className={`absolute left-0 h-0.5 w-4 rounded bg-current transition-all duration-300 ${open ? "top-1.5 -rotate-45" : "top-2.5"}`}
              />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="pointer-events-auto fixed inset-x-3 top-24 bottom-3 overflow-y-auto rounded-[1.75rem] bg-ink p-6 text-white lg:hidden">
          <nav aria-label="Navigation mobile" className="flex flex-col">
            {[...nav, { label: "Contact", href: "/contact" }].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="display border-b border-white/10 py-4 text-5xl transition-colors hover:text-lime"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <ButtonLink href="/contact" variant="light" onClick={() => setOpen(false)} className="mt-8 w-full">
            Démarrer un projet <Arrow />
          </ButtonLink>
        </div>
      )}
    </header>
  );
}
