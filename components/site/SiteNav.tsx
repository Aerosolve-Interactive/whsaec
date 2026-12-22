'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { PUBLIC_NAV } from '@/lib/site'
import { Wordmark } from './Brand'

/**
 * Public-site header. Sits clear over the first section and takes a paper
 * background with a border once the page scrolls. `over` says what the first
 * section is, so the text is readable before that happens.
 */
export default function SiteNav({ over = 'paper' }: { over?: 'ink' | 'paper' }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const sentinel = useRef<HTMLDivElement>(null)
  const header = useRef<HTMLElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const pathname = usePathname()

  useEffect(() => {
    const el = sentinel.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting))
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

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

  const solid = scrolled || open
  const tone = solid
    ? 'border-line bg-paper text-ink'
    : over === 'ink'
      ? 'border-transparent text-paper'
      : 'border-transparent text-ink'

  const close = () => setOpen(false)

  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-3 z-60 -translate-y-24 rounded-[0.625rem] bg-orange px-5 py-3 font-semibold text-ink focus:translate-y-0"
      >
        Skip to content
      </a>
      <div ref={sentinel} className="absolute inset-x-0 top-0 h-3" aria-hidden="true" />

      <header
        ref={header}
        className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${tone}`}
      >
        <nav aria-label="Main" className="wrap flex h-[4.5rem] items-center justify-between gap-6">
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
                  className={`px-3.5 py-3 text-[0.9375rem] font-medium underline decoration-2 underline-offset-8 transition-colors ${
                    here ? 'decoration-orange' : 'decoration-transparent hover:decoration-sky'
                  }`}
                >
                  {link.label}
                </Link>
              )
            })}
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
            <Link
              href="/login"
              className="hidden px-3 py-3 text-[0.9375rem] font-medium opacity-80 transition-opacity hover:opacity-100 lg:block"
            >
              Member Login
            </Link>
            <Link href="/donate" onClick={close} className="btn btn-sm btn-orange">
              Donate
            </Link>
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
          hidden={!open}
          className="h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-line bg-paper text-ink lg:hidden"
        >
          <div className="wrap flex min-h-full flex-col justify-between gap-10 py-6">
            <ul>
              {PUBLIC_NAV.map((link) => (
                <li key={link.href} className="border-b border-line">
                  <Link
                    href={link.href}
                    onClick={close}
                    aria-current={pathname === link.href ? 'page' : undefined}
                    className="display-md flex min-h-16 items-center py-3"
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
