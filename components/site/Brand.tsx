/** The mark from /logo.svg in its own colors, inlined so there is no extra request. */
export function BrandMark({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg viewBox="20 24 172 172" className={className} aria-hidden="true">
      <g transform="rotate(-6 100 100)">
        <path d="M100,44 L26,168 L56,168 L100,76 Z" fill="currentColor" />
        <path d="M100,44 L100,76 L144,168 L174,168 Z" className="fill-sky-field in-[.on-sky]:fill-white" />
      </g>
    </svg>
  )
}

export function Wordmark() {
  return (
    <span className="inline-flex items-center gap-2">
      <BrandMark />
      <span className="font-display text-xl font-bold leading-none tracking-[-0.03em]">
        AeroServe<span className="sr-only"> Youth Program</span>
      </span>
    </span>
  )
}
