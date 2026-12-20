import type { Metadata } from 'next'
import Link from 'next/link'
import SiteNav from '@/components/site/SiteNav'
import Reveal from '@/components/site/Reveal'
import DonateButton from '@/components/site/DonateButton'

export const metadata: Metadata = {
  title: 'Donate | AeroServe Youth Program',
  description:
    'Fund STEM kits for kids who love engineering. Every gift helps AeroServe members build and donate hands-on aerospace kits to children in our community.',
}

const uses = [
  {
    title: 'Build materials',
    body: 'Balsa, foam board, glue, weights, and tools. The raw materials our members turn into gliders that actually fly.',
    icon: (
      <path
        d="M4 7l8-4 8 4-8 4-8-4zm0 0v10l8 4m-8-14l8 4m0 10l8-4V7m-8 14V11"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    ),
  },
  {
    title: 'Kits for kids',
    body: 'Finished gliders and take-home STEM kits go to children who rarely get to build, test, and tinker with real engineering.',
    icon: (
      <path
        d="M21 3L3 10.5l7 2.5m11-10l-7 18-4-8m11-10L10 13"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    ),
  },
  {
    title: 'Hands-on workshops',
    body: 'Supplies for build days where our members teach lift, drag, and balance side by side with the kids they serve.',
    icon: (
      <path
        d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9L12 3z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
        fill="none"
      />
    ),
  },
]

const assurances = [
  {
    title: 'Secure checkout',
    body: 'Payments are processed by Zeffy, a donation platform built for nonprofits. We never see or store your card details.',
  },
  {
    title: 'Instant receipt',
    body: 'Zeffy emails you a receipt as soon as your gift goes through.',
  },
  {
    title: 'No platform fees',
    body: 'Zeffy does not charge us fees, so your gift goes to kits. At checkout Zeffy may suggest an optional tip to them; you can set it to zero.',
  },
]

export default function DonatePage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-white text-slate-900">
      <SiteNav />

      {/* ═══ HERO ═══════════════════════════════════════════════ */}
      <section className="relative px-6 pt-40 pb-24">
        <div className="aurora" aria-hidden="true">
          <div className="aurora-blob aurora-blob--a" />
          <div className="aurora-blob aurora-blob--b" />
          <div className="aurora-blob aurora-blob--c" />
        </div>
        <div className="grid-fade absolute inset-0" aria-hidden="true" />

        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-900/[0.08] bg-white/70 px-4 py-1.5 text-xs text-slate-600 shadow-sm backdrop-blur-sm">
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-indigo-500" fill="currentColor" aria-hidden="true">
              <path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.3 3 4.5 6.7 4.5c2.1 0 3.6 1.1 4.3 2.4.2.4.8.4 1 0 .7-1.3 2.2-2.4 4.3-2.4 3.7 0 5.8 3.8 4.3 7.2C19.5 16.4 12 21 12 21z" />
            </svg>
            Support the program
          </div>

          <h1 className="mt-8 text-[clamp(2.5rem,7vw,4.5rem)] font-semibold leading-[1.06] tracking-[-0.045em]">
            <span className="rise block" style={{ animationDelay: '80ms' }}>
              Fund STEM kits for
            </span>
            <span className="rise ink-gradient block" style={{ animationDelay: '220ms' }}>
              kids who love engineering.
            </span>
          </h1>

          <p
            className="rise mx-auto mt-7 max-w-xl text-lg leading-relaxed text-slate-500"
            style={{ animationDelay: '360ms' }}
          >
            AeroServe members design, build, and donate gliders and STEM kits to children in our
            community. Your gift buys the materials that make every build possible.
          </p>

          <div className="rise mt-10 flex flex-col items-center gap-4" style={{ animationDelay: '480ms' }}>
            <DonateButton />
            <p className="text-xs text-slate-400">
              Opens our secure donation form on Zeffy · Any amount helps
            </p>
          </div>
        </div>
      </section>

      {/* ═══ WHERE IT GOES ══════════════════════════════════════ */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Where your gift goes</p>
              <h2 className="mt-3 text-[clamp(1.85rem,4vw,2.65rem)] font-semibold leading-tight tracking-[-0.035em]">
                Straight into the hands of kids.
              </h2>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {uses.map((use, i) => (
              <Reveal key={use.title} delay={i * 110}>
                <div className="lift group h-full rounded-3xl border border-slate-900/[0.07] bg-white p-7">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-500 transition-colors duration-300 group-hover:bg-indigo-500 group-hover:text-white">
                    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
                      {use.icon}
                    </svg>
                  </span>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight">{use.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-500">{use.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ HOW GIVING WORKS ═══════════════════════════════════ */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] border border-slate-900/[0.07] px-8 py-16 md:px-16">
              <div
                className="absolute inset-0 bg-gradient-to-br from-blue-50 via-indigo-50/60 to-cyan-50"
                aria-hidden="true"
              />
              <div className="relative z-10 grid gap-12 md:grid-cols-[1fr_1.3fr] md:items-center">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-400">How giving works</p>
                  <h2 className="mt-3 text-[clamp(1.6rem,3.5vw,2.25rem)] font-semibold leading-tight tracking-[-0.03em]">
                    Simple, safe, and every dollar counts.
                  </h2>
                  <div className="mt-8">
                    <DonateButton size="md" label="Give on Zeffy" />
                  </div>
                </div>
                <ul className="space-y-6">
                  {assurances.map((a) => (
                    <li key={a.title} className="flex gap-4">
                      <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-indigo-500 shadow-sm">
                        <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" aria-hidden="true">
                          <path
                            d="M2.5 6.2l2.3 2.3 4.7-5"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <div>
                        <p className="font-medium text-slate-800">{a.title}</p>
                        <p className="mt-1 text-sm leading-relaxed text-slate-500">{a.body}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══ OTHER WAYS ═════════════════════════════════════════ */}
      <section className="px-6 py-20">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-[clamp(1.6rem,3.5vw,2.25rem)] font-semibold leading-tight tracking-[-0.03em]">
              Want to help another way?
            </h2>
            <p className="mx-auto mt-4 max-w-md leading-relaxed text-slate-500">
              Businesses and organizations can sponsor a build day or donate supplies. We would love
              to hear from you.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-medium text-slate-600 transition-all duration-300 hover:border-slate-400 hover:text-slate-900"
            >
              Get in touch
            </Link>
          </div>
        </Reveal>
      </section>

      {/* ═══ FOOTER ═════════════════════════════════════════════ */}
      <footer className="border-t border-slate-900/[0.07] px-6 py-12">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-5 text-sm text-slate-400 md:flex-row">
          <div className="flex items-center gap-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.svg" alt="" className="h-6 w-6" />
            <span>© 2026 AeroServe Youth Program. All rights reserved.</span>
          </div>
          <div className="flex gap-6">
            <Link href="/projects" className="transition-colors hover:text-slate-700">Projects</Link>
            <Link href="/curriculum" className="transition-colors hover:text-slate-700">Curriculum</Link>
            <Link href="/contact" className="transition-colors hover:text-slate-700">Contact</Link>
            <Link href="/donate" className="transition-colors hover:text-slate-700">Donate</Link>
            <Link href="/login" className="transition-colors hover:text-slate-700">Portal</Link>
          </div>
        </div>
      </footer>
    </main>
  )
}
