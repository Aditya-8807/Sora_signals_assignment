export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 font-semibold tracking-tight ${className}`}>
      <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
        <rect width="32" height="32" rx="8" className="fill-ink-900 dark:fill-white/10" />
        <path d="M6 21l6-7 5 4 9-10" fill="none" stroke="#34d399" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="26" cy="8" r="2.5" fill="#fbbf24" />
      </svg>
      SoraSignals
    </span>
  )
}
