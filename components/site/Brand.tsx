/** The mark from /logo.svg, inlined so its dark leg can follow the text color. */
export function BrandMark({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg viewBox="20 24 172 172" className={className} aria-hidden="true">
      <g transform="rotate(-6 100 100)">
        <path d="M100,44 L26,168 L56,168 L100,76 Z" fill="currentColor" />
        <path d="M100,44 L100,76 L144,168 L174,168 Z" fill="#3fa9d9" />
      </g>
    </svg>
  )
}

export function Wordmark({ full = false }: { full?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <BrandMark />
      <span className="font-display text-[1.1875rem] font-semibold leading-none tracking-[-0.03em]">
        AeroServe
        <span className={full ? '' : 'sr-only xl:not-sr-only'}> Youth Program</span>
      </span>
    </span>
  )
}
