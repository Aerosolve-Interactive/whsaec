import { DONATE_URL } from '@/lib/donate'

type Props = {
  /** `lg` for page-level calls to action, `md` for inline use. */
  size?: 'md' | 'lg'
  label?: string
  className?: string
}

/**
 * The site's donate call to action. Opens the Zeffy donation form in a new
 * tab so visitors keep their place on our site.
 *
 * Styled with the same blue → indigo → cyan ink as the hero headline, plus a
 * light sheen that sweeps across on hover (disabled under reduced motion).
 */
export default function DonateButton({ size = 'lg', label = 'Donate Now', className = '' }: Props) {
  const sizing = size === 'lg' ? 'px-8 py-4 text-base' : 'px-6 py-3 text-sm'

  return (
    <a
      href={DONATE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`donate-btn group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-500/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 ${sizing} ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        className="h-[1.15em] w-[1.15em] transition-transform duration-300 group-hover:scale-110"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.3 3 4.5 6.7 4.5c2.1 0 3.6 1.1 4.3 2.4.2.4.8.4 1 0 .7-1.3 2.2-2.4 4.3-2.4 3.7 0 5.8 3.8 4.3 7.2C19.5 16.4 12 21 12 21z" />
      </svg>
      {label}
      <span className="sr-only"> (opens Zeffy in a new tab)</span>
    </a>
  )
}
