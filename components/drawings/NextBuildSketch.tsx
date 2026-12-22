/** A dashed outline: a build that has not been drawn up yet. */
export default function NextBuildSketch({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 420 200" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeDasharray="6 6" strokeLinejoin="round" aria-hidden="true">
      <path d="M30 104H372C388 104 396 98 398 92 392 84 380 82 364 82H200L40 90Z" />
      <path d="M44 90 34 44H64L92 87" />
      <path d="M10 160H410M210 20V188" strokeDasharray="14 5 3 5" strokeWidth="1" />
    </svg>
  )
}
