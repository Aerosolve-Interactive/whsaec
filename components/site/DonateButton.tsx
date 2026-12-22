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
    <a href={DONATE_URL} target="_blank" rel="noopener noreferrer" className={`btn btn-ink ${className}`}>
      {label}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}
