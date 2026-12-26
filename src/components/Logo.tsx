import { useId } from "react";

/** Unbait mark: a bare fishing hook on a stamp-ink tile, its line cut. In the Aurora look the tile takes the signal gradient. */
export function Logo({ size = 32 }: { size?: number }) {
  const id = useId();
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="logo">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#5c4bd9" />
          <stop offset=".53" stopColor="#9259ed" />
          <stop offset="1" stopColor="#4ac6d5" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="16" fill="var(--violet, #3D3BBF)" />
      <rect className="logo-grad" x="2" y="2" width="60" height="60" rx="16" fill={`url(#${id})`} />
      <path d="M30 4v8" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" opacity=".55" />
      <path d="M26.5 14.5l7-3" stroke="#ffd23f" strokeWidth="3" strokeLinecap="round" />
      <circle cx="30" cy="20.5" r="3.6" fill="none" stroke="#fff" strokeWidth="3.4" />
      <path d="M30 24v17.5a8.5 8.5 0 0 0 17 0V35" fill="none" stroke="#fff" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M47 35l-4.6 4.4" stroke="#fff" strokeWidth="4.2" strokeLinecap="round" />
    </svg>
  );
}
