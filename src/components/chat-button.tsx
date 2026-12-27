import Link from "next/link";

export function ChatButton() {
  return (
    <Link
      href="/contact"
      className="chat-ring fixed right-4 bottom-4 z-40 inline-flex items-center gap-2 rounded-full border-[3px] border-transparent px-5 py-3 text-[15px] font-semibold text-white shadow-[0_10px_40px_rgba(0,0,0,0.25)] transition-transform duration-300 hover:-translate-y-0.5 sm:right-6 sm:bottom-6"
    >
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="size-[18px]">
        <path
          d="M10 17c4.14 0 7.5-2.91 7.5-6.5S14.14 4 10 4 2.5 6.91 2.5 10.5c0 1.38.5 2.66 1.35 3.71L3 17l3.33-1.06A8.3 8.3 0 0 0 10 17Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
      Parler à l&apos;équipe
    </Link>
  );
}
