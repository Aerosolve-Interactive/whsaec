import type { Metadata } from 'next'
import Link from 'next/link'
import { Plus } from 'lucide-react'
import SiteNav from '@/components/site/SiteNav'
import SiteFooter from '@/components/site/SiteFooter'
import DonateButton from '@/components/site/DonateButton'
import Photo from '@/components/site/Photo'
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
        {/* One photo, one line, one button */}
        <section className="grid lg:min-h-[calc(100dvh-4rem)] lg:grid-cols-[1fr_1.25fr]">
          <div className="flex flex-col justify-center px-5 py-12 md:px-10 lg:py-16">
            <h1 className="shout-xl lg:text-[clamp(4rem,7.6vw,7.25rem)]">Help us build more kits.</h1>
            <p className="lede mt-6 max-w-md">
              Gifts pay for the parts. We make the kits and give them to kids in our community.
            </p>
            <DonateButton className="mt-9 self-start" />
            <p className="mt-4 text-ink-soft">Opens our form on Zeffy. Any amount helps.</p>
          </div>
          <Photo name="handoff" className="aspect-[4/5] sm:aspect-[3/2] lg:aspect-auto" sizes="(min-width: 64rem) 56vw, 100vw" priority />
        </section>

        <section className="section">
          <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <h2 className="shout-lg">What gifts buy</h2>
              <dl className="mt-10">
                {uses.map((use) => (
                  <div key={use.title} className="border-t border-line py-6">
                    <dt className="title-lg">{use.title}</dt>
                    <dd className="mt-1 max-w-lg text-lg leading-normal">{use.body}</dd>
                  </div>
                ))}
              </dl>
              <p className="border-t border-line pt-6 text-lg">
                Have supplies or a space to offer instead?{' '}
                <Link href="/contact#donor" className="tlink">Tell us about it</Link>
              </p>
            </div>
            <Photo name="materials" className="aspect-[3/2] self-start lg:aspect-square" sizes="(min-width: 64rem) 46vw, 100vw" />
          </div>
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
