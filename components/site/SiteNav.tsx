'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Menu, X } from 'lucide-react'
import { PUBLIC_NAV } from '@/lib/site'
import { Wordmark } from './Brand'
import DonateButton from './DonateButton'

/** Where the last page's underline was, so the next page's can slide from it. */
let lastUnderline: { left: number; width: number } | undefined

/** Public-site header: one quiet paper bar that stays put. */
export default function SiteNav() {
  const [open, setOpen] = useState(false)
  const header = useRef<HTMLElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const top = useRef<HTMLSpanElement>(null)
  const pathname = usePathname()

  // Tells the page it has been scrolled: the bar tightens, the scroll cue leaves.
  useEffect(() => {
    const el = top.current
    if (!el) return
    const root = document.documentElement
    const observer = new IntersectionObserver(([entry]) => root.toggleAttribute('data-scrolled', !entry.isIntersecting))
    observer.observe(el)
    return () => {
      observer.disconnect()
      root.removeAttribute('data-scrolled')
    }
  }, [])

  // The underline slides from the link of the page we came from to this one.
  useEffect(() => {
    const link = header.current?.querySelector<HTMLElement>('.nav-link[aria-current]')
    const from = lastUnderline
    const to = link?.offsetParent ? link.getBoundingClientRect() : undefined
    lastUnderline = to && { left: to.left, width: to.width }
    if (!from || !to || !link || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    link.animate(
      [{ transform: `translateX(${from.left - to.left}px) scaleX(${from.width / to.width})` }, { transform: 'none' }],
      { duration: 450, easing: 'cubic-bezier(0.215, 0.61, 0.355, 1)', pseudoElement: '::after' }
    )
  }, [pathname])

  // While the menu is open: Escape closes it, tabbing out closes it, the page
  // behind stays put, and growing to desktop width dismisses it.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      toggle.current?.focus()
    }
    const onFocus = (e: FocusEvent) => {
      if (!header.current?.contains(e.target as Node)) setOpen(false)
    }
    const wide = window.matchMedia('(min-width: 64rem)')
    const onWide = () => wide.matches && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.addEventListener('focusin', onFocus)
    wide.addEventListener('change', onWide)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('focusin', onFocus)
      wide.removeEventListener('change', onWide)
      document.body.style.overflow = ''
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <>
      <span ref={top} aria-hidden="true" className="pointer-events-none absolute left-0 top-0 h-6 w-px" />
      <a
        href="#main"
        className="fixed left-4 top-3 z-60 -translate-y-24 rounded bg-ink px-5 py-3 font-semibold text-paper focus:translate-y-0"
      >
        Skip to content
      </a>
      <header
        ref={header}
        data-open={open || undefined}
        className="site-header sticky top-0 z-50"
      >
        <nav aria-label="Main" className="wrap relative z-1 flex h-16 items-center justify-between gap-6">
          <Link href="/" onClick={close} className="shrink-0 py-2">
            <Wordmark />
          </Link>

          <div className="hidden items-center gap-1 lg:flex">
            {PUBLIC_NAV.map((link) => {
              const here = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={here ? 'page' : undefined}
                  className="nav-link mx-2.5 whitespace-nowrap py-3 xl:mx-3.5"
                >
                  {link.label}
                </Link>
              )
            })}
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
            <Link
              href="/login"
              className="nav-link mx-3 hidden whitespace-nowrap py-3 lg:block"
            >
              Member Login
            </Link>
            {/* On the donate page itself this goes straight to the form. */}
            {pathname === '/donate' ? (
              <DonateButton label="Donate" className="btn-sm" />
            ) : (
              <Link href="/donate" onClick={close} className="btn btn-sm btn-ink">
                Donate
              </Link>
            )}
            <button
              ref={toggle}
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="-mr-2 grid h-11 w-11 place-items-center lg:hidden"
            >
              {open ? <X size={26} aria-hidden="true" /> : <Menu size={26} aria-hidden="true" />}
            </button>
          </div>
        </nav>

        <div
          id="mobile-menu"
          className="mobile-menu absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto bg-paper text-ink lg:hidden"
        >
          <div className="wrap flex min-h-full flex-col justify-between gap-10 py-6">
            <ul>
              {PUBLIC_NAV.map((link, i) => (
                <li key={link.href} className="border-b border-line" style={{ '--i': i } as CSSProperties}>
                  <Link
                    href={link.href}
                    onClick={close}
                    aria-current={pathname === link.href ? 'page' : undefined}
                    className="shout-md flex min-h-16 items-center py-3"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/login" onClick={close} className="btn btn-line w-full">
              Member Login
            </Link>
          </div>
        </div>
      </header>
    </>
  )
}
