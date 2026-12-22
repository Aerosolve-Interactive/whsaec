import Link from 'next/link'
import { DONATE_URL } from '@/lib/donate'
import { PUBLIC_NAV } from '@/lib/site'
import { Wordmark } from './Brand'

const linkClass =
  'inline-flex min-h-11 items-center text-fog underline decoration-transparent decoration-2 underline-offset-4 transition-colors hover:text-paper hover:decoration-sky'

export default function SiteFooter() {
  return (
    <footer className="on-ink border-t border-paper/15 bg-ink text-paper">
      <div className="wrap grid gap-12 py-14 md:grid-cols-[1.6fr_1fr_1fr] md:py-20">
        <div>
          <Wordmark full />
          <p className="mt-5 max-w-sm text-fog">
            A student-led youth nonprofit. Founded at Wakeland High School in Frisco, Texas.
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-semibold">Explore</h2>
          <ul className="mt-2">
            {PUBLIC_NAV.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-semibold">Take part</h2>
          <ul className="mt-2">
            <li>
              <Link href="/donate" className={linkClass}>Where donations go</Link>
            </li>
            <li>
              <a href={DONATE_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
                Donate via Zeffy<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <Link href="/contact" className={linkClass}>Join or partner</Link>
            </li>
            <li>
              <Link href="/login" className={linkClass}>Member Login</Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="wrap pb-10 text-sm text-fog-mute">
        © {new Date().getFullYear()} AeroServe Youth Program. All rights reserved.
      </div>
    </footer>
  )
}
