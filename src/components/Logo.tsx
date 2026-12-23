export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <circle cx="24" cy="19" r="10" fill="var(--color-sun)" />
      <g fill="none" strokeLinecap="round" strokeWidth="3.4">
        <path d="M5 25c3 11 10.500 17 19 17s16-6 19-17" stroke="var(--color-cream)" />
        <path d="M8 28c8 6 20 8 33 0" stroke="var(--color-sky)" />
        <path d="M11 34c8 3 17 3 27-4" stroke="var(--color-rose)" />
      </g>
    </svg>
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-2">
      <LogoMark />
      <span className="font-display text-xl">Weathernest</span>
    </span>
  );
}
