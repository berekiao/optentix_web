const tones = { lime: "bg-lime", pink: "bg-pink", yellow: "bg-yellow", sky: "bg-sky" } as const;

const PATTERN = [1, 0, 1, 1, 0, 0, 1, 0, 1, 1, 1, 0, 0, 1, 1];

export function DotIcon({ tone }: { tone: keyof typeof tones }) {
  return (
    <span aria-hidden="true" className="grid size-11 grid-cols-5 place-content-center gap-[3px] rounded-xl bg-ink p-2">
      {PATTERN.map((on, i) => (
        <span
          key={i}
          className={`size-1 rounded-full ${on ? `${tones[tone]} dot-blink` : "bg-white/15"}`}
          style={on ? { animationDelay: `${(i * 137) % 1400}ms` } : undefined}
        />
      ))}
    </span>
  );
}
