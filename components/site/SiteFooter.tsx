import Link from 'next/link'
import { ArrowUp } from 'lucide-react'
import Line from '@/components/motion/Line'
import Reveal from '@/components/motion/Reveal'
import { DONATE_URL } from '@/lib/donate'
import { PUBLIC_NAV } from '@/lib/site'
import { Wordmark } from './Brand'

const link = 'inline-flex min-h-11 items-center hover:underline hover:underline-offset-4'

export default function SiteFooter() {
  return (
    <footer className="on-sky bg-sky-field">
      <div className="wrap flex flex-col gap-8 py-12 md:flex-row md:items-start md:justify-between md:py-16">
        <div>
          <Link href="/" className="inline-flex min-h-11 items-center">
            <Wordmark />
          </Link>
          <p className="mt-2">
            Student-led youth nonprofit
            <br />
            Wakeland High School, Frisco, Texas
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-14 sm:grid-cols-3">
            {PUBLIC_NAV.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={link}>{l.label}</Link>
              </li>
            ))}
            <li>
              <Link href="/donate" className={link}>What gifts buy</Link>
            </li>
            <li>
              <a href={DONATE_URL} target="_blank" rel="noopener noreferrer" className={link}>
                Donate via Zeffy<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <Link href="/login" className={link}>Member Login</Link>
            </li>
          </ul>
        </nav>
      </div>
      <div className="wrap" aria-hidden="true">
        <Reveal kind="lines" className="shout-footer"><Line>AeroServe</Line></Reveal>
      </div>
      <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-6 text-sm">
        <p>© {new Date().getFullYear()} AeroServe Youth Program. All rights reserved.</p>
        <a href="#top" className="to-top inline-flex min-h-11 items-center gap-2 text-base hover:underline hover:underline-offset-4">
          Back to top
          <ArrowUp size={18} aria-hidden="true" />
        </a>
      </div>
    </footer>
  )
}
