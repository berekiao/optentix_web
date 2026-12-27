import Link from "next/link";
import { site } from "@/lib/site";

export function Wordmark({ className = "", light = false }: { className?: string; light?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-[0.22em] leading-none font-extrabold tracking-[-0.07em] ${light ? "text-fg" : "text-ink"} ${className}`}
    >
      <span aria-hidden="true" className="relative size-[1.02em]">
        <span className="absolute top-0 left-0 size-[0.5em] rounded-full bg-sky" />
        <span className="absolute top-0 right-0 size-[0.5em] rounded-full bg-pink" />
        <span className="absolute bottom-0 left-0 size-[0.5em] rounded-full bg-lime" />
        <span className={`absolute right-0 bottom-0 size-[0.5em] rounded-full ${light ? "bg-fg" : "bg-ink"}`} />
      </span>
      {site.name.toLowerCase()}
    </span>
  );
}

export function Logo({ className = "text-[1.6rem]", light = false }: { className?: string; light?: boolean }) {
  return (
    <Link href="/" aria-label={`${site.name}, accueil`} className="inline-flex">
      <Wordmark className={className} light={light} />
    </Link>
  );
}
