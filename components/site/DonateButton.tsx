import { ArrowUpRight } from 'lucide-react'
import { DONATE_URL } from '@/lib/donate'

type Props = {
  label?: string
  className?: string
}

/**
 * The site's donate call to action. Opens the Zeffy donation form in a new
 * tab so visitors keep their place on our site.
 */
export default function DonateButton({ label = 'Donate via Zeffy', className = '' }: Props) {
  return (
    <a href={DONATE_URL} target="_blank" rel="noopener noreferrer" className={`btn btn-orange ${className}`}>
      {label}
      <ArrowUpRight className="arrow-out" size={18} strokeWidth={2.25} aria-hidden="true" />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}
