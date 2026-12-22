import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Plus } from 'lucide-react'
import SiteNav from '@/components/site/SiteNav'
import SiteFooter from '@/components/site/SiteFooter'
import DonateButton from '@/components/site/DonateButton'
import KitDrawing, { KIT_PARTS } from '@/components/drawings/KitDrawing'
import { pageMeta } from '@/lib/meta'

export const revalidate = 86400

export const metadata: Metadata = pageMeta({
  title: 'Donate',
  path: '/donate',
  description:
    'Fund STEM kits for kids who love engineering. Every gift helps AeroServe members build and donate hands-on aerospace kits to children in our community.',
})

const uses = [
  {
    title: 'Build materials',
    body: 'Balsa, foam board, glue, weights, and tools. The raw materials our members turn into working projects.',
  },
  {
    title: 'Kits for kids',
    body: 'Gliders and take-home STEM kits for kids who rarely get to build, test, and tinker with real engineering.',
  },
  {
    title: 'Build days',
    body: 'Supplies for hands-on sessions where members teach lift, drag, and balance side by side with kids.',
  },
]

const questions = [
  {
    q: 'Is my payment secure?',
    a: 'Payments are processed by Zeffy, a donation platform built for nonprofits. We never see or store your card details.',
  },
  {
    q: 'Will I get a receipt?',
    a: 'Yes. Zeffy emails you a receipt as soon as your gift goes through.',
  },
  {
    q: 'How much of my gift reaches the program?',
    a: 'Zeffy does not charge us fees, so your gift goes to kits. At checkout Zeffy may suggest an optional tip to them. You can set it to zero.',
  },
  {
    q: 'Who runs AeroServe?',
    a: 'Students. AeroServe was founded at Wakeland High School in Frisco, Texas, and members run the builds themselves.',
  },
]

export default function DonatePage() {
  return (
    <>
      <SiteNav />
      <main id="main" className="overflow-x-clip">
        {/* ── Ask ──────────────────────────────────────────────── */}
        <section className="grid-paper bg-balsa-lo">
          <div className="wrap grid gap-10 pb-14 pt-28 md:pb-20 md:pt-36 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-6">
            <div>
              <h1 className="display-xl lg:text-[5.25rem]">Fund the next build.</h1>
              <p className="lede mt-6 max-w-lg text-ink-soft">
                Your gift buys the materials AeroServe members build with, and the STEM kits they give
                to kids in our community.
              </p>
              <DonateButton className="mt-8 w-full sm:w-auto" />
              <p className="mt-4 text-[0.9375rem] text-ink-soft">
                Opens our donation form on Zeffy. Any amount helps.
              </p>
            </div>
            <figure>
              <KitDrawing className="w-full" />
              <figcaption>
                <p className="mb-3 font-semibold">Inside our current project, the glider kit</p>
                <ol className="grid grid-cols-2 gap-x-6 gap-y-1.5 sm:grid-cols-3">
                  {KIT_PARTS.map((part, i) => (
                    <li key={part} className="text-[0.9375rem]">
                      <span className="mr-2 font-mono font-semibold">{i + 1}</span>
                      {part}
                    </li>
                  ))}
                </ol>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* ── What it funds ────────────────────────────────────── */}
        <section className="section">
          <div className="wrap">
            <h2 className="display-lg max-w-3xl">What your gift pays for</h2>
            <dl className="mt-12 md:mt-16">
              {uses.map((use) => (
                <div key={use.title} className="grid gap-2 border-t border-ink/25 py-8 md:grid-cols-[1fr_1.4fr] md:gap-10 md:py-10">
                  <dt className="display-md">{use.title}</dt>
                  <dd className="lede max-w-xl text-ink-soft">{use.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ── Questions ────────────────────────────────────────── */}
        <section className="on-ink section bg-ink text-paper">
          <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
            <div>
              <h2 className="display-lg">Before you give</h2>
              <DonateButton className="mt-8 hidden lg:inline-flex" />
            </div>
            <div>
              {questions.map((item, i) => (
                <details key={item.q} open={i === 0} className="group border-t border-paper/20 last:border-b">
                  <summary className="flex min-h-16 list-none items-center justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
                    <h3 className="display-sm">{item.q}</h3>
                    <Plus className="shrink-0 transition-transform duration-300 group-open:rotate-45" size={22} aria-hidden="true" />
                  </summary>
                  <p className="answer max-w-2xl pb-7 text-fog">{item.a}</p>
                </details>
              ))}
              <DonateButton className="mt-10 w-full sm:w-auto lg:hidden" />
            </div>
          </div>
        </section>

        {/* ── Other ways ───────────────────────────────────────── */}
        <section className="section">
          <div className="wrap flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="display-lg max-w-2xl">Have supplies or a space instead?</h2>
              <p className="lede mt-5 max-w-xl text-ink-soft">
                Businesses and organizations can sponsor a build day or donate materials.
              </p>
            </div>
            <Link href="/contact#donor" className="btn btn-ink self-start md:self-auto">
              Offer a build day or supplies
              <ArrowRight className="arrow" size={18} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
