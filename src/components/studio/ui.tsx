import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { Focus } from "./focus";

export function Wrap({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={`mx-auto w-full max-w-[78rem] px-4 sm:px-8 ${className}`}>{children}</div>;
}

export function ArrowUpRight({ className = "size-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path d="M4.5 11.5l7-7M5.5 4.5h6v6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Bouton principal : la pastille noire traverse le bouton au survol. */
export function PrimaryLink({ children, className = "", ...props }: ComponentProps<typeof Link>) {
  return (
    <Link
      className={`group relative inline-flex h-12 items-center overflow-hidden rounded-full bg-fg pr-6 pl-14 font-medium tracking-tight text-canvas transition-[padding] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:pr-14 hover:pl-6 ${className}`}
      {...props}
    >
      <span className="absolute left-1 grid size-10 place-items-center rounded-full bg-canvas text-fg transition-[left] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:left-[calc(100%-2.75rem)]">
        <ArrowUpRight />
      </span>
      {children}
    </Link>
  );
}

export function GlassLink({ children, className = "", ...props }: ComponentProps<typeof Link>) {
  return (
    <Link
      className={`group glass-pill inline-flex h-12 items-center gap-4 rounded-full pr-1.5 pl-5 text-[15px] font-medium tracking-tight text-fg transition-colors duration-300 hover:border-fg/35 ${className}`}
      {...props}
    >
      {children}
      <span className="grid size-9 place-items-center rounded-full bg-fg text-canvas transition-transform duration-500 group-hover:rotate-45">
        <ArrowUpRight />
      </span>
    </Link>
  );
}

export function SectionHead({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <Focus text={title} className="text-[clamp(2.1rem,4.6vw,3.9rem)] leading-[1.04] font-semibold tracking-[-0.045em] text-balance" />
      {children && <div className="mx-auto mt-5 max-w-xl text-lg text-pretty text-fg/60">{children}</div>}
    </div>
  );
}
