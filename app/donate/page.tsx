import type { Metadata } from 'next'
import Link from 'next/link'
import { Plus } from 'lucide-react'
import SiteNav from '@/components/site/SiteNav'
import SiteFooter from '@/components/site/SiteFooter'
import DonateButton from '@/components/site/DonateButton'
import { pageMeta } from '@/lib/meta'

export const revalidate = 86400

export const metadata: Metadata = pageMeta({
  title: 'Donate',
  path: '/donate',
  description:
    'Gifts to AeroServe pay for balsa, foam board, glue, weights, and tools. Students in Frisco, TX turn them into kits for kids.',
})

const uses = [
  { title: 'Materials', body: 'Balsa, foam board, glue, weights, and tools for members to build with.' },
  { title: 'Kits', body: 'Gliders and take-home STEM kits for kids who rarely get to build things like this.' },
  { title: 'Build days', body: 'Supplies for sessions where members and kids build side by side.' },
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
      <main id="main">
        {/* One line, one button */}
        <section className="on-sky bg-sky-field">
          <div className="wrap flex flex-col justify-between gap-14 py-10 md:py-14 lg:min-h-[calc(100dvh-4rem)]">
            <h1 className="shout-xl lg:text-[clamp(8rem,15.5vw,15.5rem)]">Help us build more kits.</h1>
            <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-8">
              <p className="lede max-w-xl font-medium">
                Gifts pay for the parts. We make the kits and give them to kids in our community.
              </p>
              <div>
                <DonateButton />
                <p className="mt-3">Opens our form on Zeffy. Any amount helps.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="wrap section">
          <h2 className="sr-only">What gifts buy</h2>
          <dl>
            {uses.map((use) => (
              <div key={use.title} className="grid gap-x-12 gap-y-3 border-t-[3px] border-ink py-7 md:grid-cols-[1.3fr_1fr] md:items-end md:py-10">
                <dt className="shout-lg">{use.title}</dt>
                <dd className="text-lg leading-normal">{use.body}</dd>
              </div>
            ))}
          </dl>
          <p className="border-t-[3px] border-ink pt-7 text-lg">
            Have supplies or a space to offer instead?{' '}
            <Link href="/contact#donor" className="tlink">Tell us about it</Link>
          </p>
        </section>

        <section className="wrap pb-[clamp(5rem,10vw,9.5rem)]">
          <h2 className="shout-lg">Before you give</h2>
          <div className="mt-10 max-w-4xl">
            {questions.map((item, i) => (
              <details key={item.q} open={i === 0} className="group border-t border-line last:border-b">
                <summary className="flex min-h-16 list-none items-center justify-between gap-6 py-4 [&::-webkit-details-marker]:hidden">
                  <h3 className="title-md">{item.q}</h3>
                  <Plus className="shrink-0 transition-transform duration-200 group-open:rotate-45" size={22} aria-hidden="true" />
                </summary>
                <p className="answer max-w-2xl pb-6 text-lg leading-normal">{item.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
