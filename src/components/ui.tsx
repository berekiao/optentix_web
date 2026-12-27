import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { SingleScene } from "./three";
import { EXTENTS } from "./three/extents";
import type { ColorName, ShapeKind } from "./three/shapes";

export function Container({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={`mx-auto w-full max-w-[82rem] px-5 sm:px-10 lg:px-16 ${className}`}>{children}</div>;
}

type ButtonVariant = "dark" | "light" | "outline" | "outline-light";

const buttonStyles: Record<ButtonVariant, string> = {
  dark: "bg-ink text-white hover:bg-black",
  light: "bg-white text-ink hover:bg-lime",
  outline: "border border-ink/15 bg-white text-ink hover:border-ink",
  "outline-light": "border border-white/50 text-white hover:bg-white hover:text-ink",
};

export function ButtonLink({
  variant = "dark",
  className = "",
  children,
  ...props
}: ComponentProps<typeof Link> & { variant?: ButtonVariant }) {
  return (
    <Link
      className={`group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-semibold tracking-tight transition-all duration-300 hover:-translate-y-0.5 ${buttonStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </Link>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={`size-4 transition-transform duration-300 group-hover:translate-x-0.5 ${className}`}
    >
      <path d="M3 8h10m0 0L9 4m4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const tagText: Record<string, string> = {
  lime: "text-lime",
  pink: "text-pink",
  yellow: "text-yellow",
  sky: "text-sky",
  white: "text-white",
};

export function Tag({ children, tone = "lime" }: { children: ReactNode; tone?: keyof typeof tagText }) {
  return (
    <span className={`inline-flex items-center rounded-full bg-ink px-3.5 py-1.5 text-sm font-semibold tracking-tight ${tagText[tone]}`}>
      {children}
    </span>
  );
}

export function MonoLabel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`font-mono text-xs tracking-wider text-muted uppercase ${className}`}>{children}</span>;
}

const panelBg = {
  pink: "bg-pink",
  yellow: "bg-yellow",
  sky: "bg-sky",
  lime: "bg-lime",
  ink: "bg-ink text-white",
  white: "bg-white",
} as const;

export function Panel({
  tone,
  id,
  className = "",
  children,
}: {
  tone: keyof typeof panelBg;
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="px-3 sm:px-6">
      <div className={`relative overflow-hidden rounded-[1.75rem] sm:rounded-[2.25rem] ${panelBg[tone]} ${className}`}>
        {children}
      </div>
    </section>
  );
}

export function Inline3D({ kind, color }: { kind: ShapeKind; color: ColorName }) {
  const [w, h] = EXTENTS[kind];
  return (
    <span
      className="relative mx-[0.06em] inline-block h-[0.82em] align-[-0.05em]"
      style={{ width: `${Math.min(1.9, (0.82 * w) / h).toFixed(2)}em` }}
    >
      <SingleScene kind={kind} color={color} className="absolute -inset-x-[14%] -inset-y-[18%]" />
    </span>
  );
}
