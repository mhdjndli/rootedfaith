// Placeholder mark for Rooted Faith Islamic Academy until the real logo arrives:
// a tree whose roots are drawn in gold. Same drawing as src/app/icon.svg.
export function LogoMark({ size = 44, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label="Rooted Faith Islamic Academy"
      className={className}
    >
      <rect width="64" height="64" rx="14" fill="#2F7A5D" />
      <circle cx="32" cy="23" r="13" fill="#F3F7F1" />
      <path d="M32 30v15" stroke="#F3F7F1" strokeWidth="4.5" strokeLinecap="round" />
      <path
        d="M32 45c-4 0-8.5 2.5-11 7M32 45c4 0 8.5 2.5 11 7M32 45v8"
        stroke="#E0B65A"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <LogoMark size={44} className="rounded-lg flex-shrink-0" />
      <span className="leading-tight">
        <span className={`block font-heading text-lg font-bold ${light ? "text-white" : "text-text"}`}>
          Rooted Faith
        </span>
        <span className={`block text-[0.7rem] font-semibold uppercase tracking-[0.14em] ${light ? "text-white/60" : "text-orange-dark"}`}>
          Islamic Academy
        </span>
      </span>
    </span>
  );
}
