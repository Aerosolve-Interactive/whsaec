import type { Metadata } from 'next'
import Link from 'next/link'
import { Package, Gift, Users, Check, ArrowRight } from 'lucide-react'
import SiteNav from '@/components/site/SiteNav'
import SiteFooter from '@/components/site/SiteFooter'
import Reveal from '@/components/site/Reveal'
import DonateButton from '@/components/site/DonateButton'

// Title is just the page name: app/layout.tsx applies the
// "%s - AeroServe Youth Program" template, so repeating the org here
// would render it twice in the tab.
export const metadata: Metadata = {
  title: 'Donate',
  description:
    'Fund STEM kits for kids who love engineering. Every gift helps AeroServe members build and donate hands-on aerospace kits to children in our community.',
}

const uses = [
  {
    title: 'Build materials',
    body: 'Balsa, foam board, glue, weights, and tools. The raw materials our members turn into gliders that actually fly.',
    Icon: Package,
  },
  {
    title: 'Kits for kids',
    body: 'Finished gliders and take-home STEM kits go to children who rarely get to build, test, and tinker with real engineering.',
    Icon: Gift,
  },
  {
    title: 'Hands-on workshops',
    body: 'Supplies for build days where our members teach lift, drag, and balance side by side with the kids they serve.',
    Icon: Users,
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
    <>
      <SiteNav />

      <main>
        {/* ═══ HERO ═══════════════════════════════════════════════ */}
        <section className="relative overflow-hidden border-b border-[var(--hairline)]">
          <div className="rake-field pointer-events-none absolute inset-0" aria-hidden="true" />
          <div
            className="brand-bloom pointer-events-none absolute -right-20 -top-24 h-[26rem] w-[26rem]"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-6xl px-5 pb-20 pt-32 sm:px-8 lg:pb-24 lg:pt-36">
            <h1 className="max-w-3xl text-[clamp(2.25rem,4.8vw,3.4rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-[var(--ink)]">
              Fund STEM kits for kids who love engineering.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--ink-soft)]">
              AeroServe members design, build, and donate gliders and STEM kits to
              children in our community. Your gift buys the materials that make
              every build possible.
            </p>

            <div className="mt-10 flex flex-col items-start gap-3">
              <DonateButton />
              <p className="text-xs text-[var(--ink-muted)]">
                Opens our secure donation form on Zeffy. Any amount helps.
              </p>
            </div>
          </div>
        </section>

        {/* ═══ WHERE IT GOES ══════════════════════════════════════ */}
        {/* Hairline columns rather than three equal cards, so this reads
            as one statement split in three instead of a feature grid. */}
        <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-24">
          <Reveal>
            <h2 className="max-w-lg text-[clamp(1.8rem,3.6vw,2.6rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-[var(--ink)]">
              Straight into the hands of kids.
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius)] border border-[var(--hairline)] bg-[var(--hairline)] md:grid-cols-3">
            {uses.map((use, i) => (
              <Reveal key={use.title} delay={i * 90}>
                <div className="h-full bg-[var(--panel)] p-7 lg:p-8">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] bg-[var(--brand-sky-wash)] text-[var(--brand-sky-deep)]">
                    <use.Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold tracking-[-0.02em] text-[var(--ink)]">
                    {use.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-soft)]">
                    {use.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ═══ HOW GIVING WORKS ═══════════════════════════════════ */}
        <section className="border-y border-[var(--hairline)] bg-[var(--panel)]">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-24">
            <Reveal>
              <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:items-start lg:gap-16">
                <div>
                  <h2 className="text-[clamp(1.6rem,3.2vw,2.2rem)] font-semibold leading-[1.15] tracking-[-0.03em] text-[var(--ink)]">
                    Simple, safe, and every dollar counts.
                  </h2>
                  <div className="mt-8">
                    <DonateButton size="md" label="Give on Zeffy" />
                  </div>
                </div>

                <ul className="flex flex-col">
                  {assurances.map((a, i) => (
                    <li
                      key={a.title}
                      className={`flex gap-4 py-5 ${
                        i !== 0 ? 'border-t border-[var(--hairline)]' : 'pt-0'
                      }`}
                    >
                      <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--ok-wash)] text-[var(--ok)]">
                        <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                      </span>
                      <div>
                        <p className="font-medium text-[var(--ink)]">{a.title}</p>
                        <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-soft)]">
                          {a.body}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ═══ OTHER WAYS ═════════════════════════════════════════ */}
        <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-24">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-7 lg:flex-row lg:items-center">
              <div>
                <h2 className="text-[clamp(1.5rem,3vw,2.1rem)] font-semibold leading-[1.15] tracking-[-0.03em] text-[var(--ink)]">
                  Want to help another way?
                </h2>
                <p className="mt-3 max-w-md leading-relaxed text-[var(--ink-soft)]">
                  Businesses and organizations can sponsor a build day or donate
                  supplies. We would love to hear from you.
                </p>
              </div>
              <Link
                href="/contact"
                className="tactile group inline-flex shrink-0 items-center gap-2 rounded-full border border-[var(--hairline-strong)] bg-[var(--panel)] px-6 py-3.5 text-sm font-medium text-[var(--ink)] hover:border-[var(--brand-sky)]"
              >
                Get in touch
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Reveal>
        </section>
      </main>

      <SiteFooter />
    </>
  )
}
