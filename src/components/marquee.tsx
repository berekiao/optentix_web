import { Fragment, type ReactNode } from "react";

export function Marquee({
  children,
  reverse = false,
  repeat = 2,
  className = "",
}: {
  children: ReactNode;
  reverse?: boolean;
  repeat?: number;
  className?: string;
}) {
  const track = Array.from({ length: repeat }, (_, i) => <Fragment key={i}>{children}</Fragment>);

  return (
    <div
      className={`marquee relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] ${className}`}
    >
      <div className={`flex w-max shrink-0 ${reverse ? "animate-marquee-reverse" : "animate-marquee"}`}>
        <div className="flex shrink-0">{track}</div>
        <div className="flex shrink-0" aria-hidden="true">
          {track}
        </div>
      </div>
    </div>
  );
}
