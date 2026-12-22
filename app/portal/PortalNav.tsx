'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { ChevronDown } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { Wordmark } from '@/components/site/Brand'

interface Props {
  fullName: string
  role: string
  area?: 'portal' | 'admin'
}

const PORTAL_LINKS = [
  { href: '/portal/dashboard', label: 'Dashboard' },
  { href: '/portal/hours', label: 'My Hours' },
  { href: '/portal/projects', label: 'My Projects' },
]

const ADMIN_LINKS = [
  { href: '/admin', label: 'Overview' },
  { href: '/admin/hours', label: 'Hours' },
  { href: '/admin/members', label: 'Members' },
  { href: '/admin/projects', label: 'Projects' },
]

export default function PortalNav({ fullName, role, area = 'portal' }: Props) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const router = useRouter()
  const pathname = usePathname()
  const supabase = createClient()
  const isStaff = role === 'admin' || role === 'officer'

  useEffect(() => {
    if (!open) return
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key !== 'Escape') return
      setOpen(false)
      button.current?.focus()
    }
    document.addEventListener('mousedown', handleClick)
    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('mousedown', handleClick)
      document.removeEventListener('keydown', handleKey)
    }
  }, [open])

  async function handleSignOut() {
    await supabase.auth.signOut()
    router.push('/login')
  }

  const admin = area === 'admin'
  const links =
    area === 'admin'
      ? ADMIN_LINKS
      : isStaff
        ? [...PORTAL_LINKS, { href: '/admin', label: 'Admin' }]
        : PORTAL_LINKS

  return (
    <header
      className={`sticky top-0 z-40 border-b ${admin ? 'on-dark border-ink bg-ink text-white' : 'border-line bg-paper'}`}
    >
      <div className="wrap wrap-app flex flex-wrap items-center gap-x-8">
        <Link href="/" className="flex h-16 items-center gap-3">
          <Wordmark />
          {admin && <span className="pill bg-sky-field text-ink">Admin</span>}
        </Link>

        <nav
          aria-label={area === 'admin' ? 'Admin' : 'Member portal'}
          className={`order-last -mx-5 basis-[calc(100%+2.5rem)] overflow-x-auto border-t px-2 md:order-none md:mx-0 md:basis-auto md:overflow-visible md:border-0 md:px-0 ${admin ? 'border-white/20' : 'border-line'}`}
        >
          <ul className="flex">
            {links.map((link) => {
              const here = pathname === link.href
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={here ? 'page' : undefined}
                    className={`flex h-12 items-center whitespace-nowrap border-b-2 px-3 pt-0.5 transition-colors md:h-16 md:px-4 ${
                      here
                        ? `font-semibold ${admin ? 'border-sky-field' : 'border-ink'}`
                        : `border-transparent ${admin ? 'text-white/75 hover:text-white' : 'text-ink-soft hover:text-ink'}`
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="relative ml-auto flex items-center gap-6" ref={ref}>
          {admin && (
            <Link href="/portal/dashboard" className="hidden min-h-11 items-center text-white/75 hover:text-white lg:inline-flex">
              Back to my dashboard
            </Link>
          )}
          <button
            ref={button}
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="account-menu"
            className="flex h-11 items-center gap-2.5"
          >
            <span className="grid h-8 w-8 place-items-center rounded bg-paper-lo text-sm font-semibold text-ink" aria-hidden="true">
              {fullName.charAt(0).toUpperCase()}
            </span>
            <span className="max-sm:sr-only">{fullName.split(' ')[0]}</span>
            <span className="sr-only">account menu</span>
            <ChevronDown size={16} className={`transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
          </button>

          {open && (
            <div id="account-menu" className="menu-pop on-light absolute right-0 top-13 z-50 w-60 overflow-hidden rounded border border-line bg-paper-hi text-ink shadow-[0_8px_24px_-8px_rgb(16_20_24/0.25)]">
              <div className="border-b border-line px-4 py-3">
                <p className="font-semibold leading-snug">{fullName}</p>
                <p className="text-sm capitalize text-ink-soft">{role}</p>
              </div>
              <Link
                href="/portal/dashboard"
                className="flex min-h-11 items-center px-4 hover:bg-paper-lo"
                onClick={() => setOpen(false)}
              >
                {admin ? 'My dashboard' : 'Dashboard'}
              </Link>
              <button
                type="button"
                onClick={handleSignOut}
                className="flex min-h-11 w-full items-center px-4 text-left font-medium text-alert hover:bg-alert-bg"
              >
                Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
