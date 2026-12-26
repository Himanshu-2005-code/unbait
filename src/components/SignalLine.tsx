import { useId } from "react";

/** Noise that resolves into a clean wave: Unbait's "signal" motif. Decorative. */
export function SignalLine({ animate = false, className = "" }: { animate?: boolean; className?: string }) {
  const id = useId();
  return (
    <svg className={`signal-line ${animate ? "animate" : ""} ${className}`} viewBox="0 0 480 52" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={id}>
          <stop stopColor="#7451e8" />
          <stop offset=".58" stopColor="#9f5ff1" />
          <stop offset="1" stopColor="#38bfd4" />
        </linearGradient>
      </defs>
      <path
        pathLength={1}
        d="M2 26 L14 17 L23 36 L32 9 L44 40 L55 21 L66 30 L77 7 L90 45 L101 20 L114 30 L128 16 L141 34 Q160 12 180 26 T220 26 Q242 9 264 26 T308 26 Q330 12 352 26 T396 26 Q419 15 441 26 T478 26"
        stroke={`url(#${id})`}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
