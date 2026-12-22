import type { Metadata } from 'next'
import Link from 'next/link'
import { Words } from '@/components/motion/Line'
import Disclosure from '@/components/motion/Disclosure'
import Reveal from '@/components/motion/Reveal'
import SiteNav from '@/components/site/SiteNav'
import SiteFooter from '@/components/site/SiteFooter'
import DonateButton from '@/components/site/DonateButton'
import { pageMeta } from '@/lib/meta'
import DonateBar from './DonateBar'
import Materials from './Materials'

export const revalidate = 86400

export const metadata: Metadata = pageMeta({
  title: 'Donate',
  path: '/donate',
  description:
    'Gifts to AeroServe pay for balsa, foam board, glue, weights, and tools. Students in Frisco, TX turn them into kits for kids.',
})

const uses = [
  { title: 'Materials', body: <Materials /> },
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
            <h1 className="load-lines shout-xl max-[359px]:text-[3.5rem] lg:text-[calc((min(100vw,90rem)-5rem)*0.16)]"><Words>Help us build more kits.</Words></h1>
            <div className="load-rise flex flex-wrap items-end justify-between gap-x-12 gap-y-8 [--i:4]">
              <p className="lede max-w-xl font-medium">
                Gifts pay for the parts. We make the kits and give them to kids in our community.
              </p>
              <div id="give">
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
              <Reveal kind="row" key={use.title} className="rule grid gap-x-12 gap-y-3 py-7 md:grid-cols-[1.3fr_1fr] md:items-end md:py-10">
                <dt className="shout-lg">{use.title}</dt>
                <dd className="text-lg leading-normal">{use.body}</dd>
              </Reveal>
            ))}
          </dl>
          <p className="border-t-[3px] border-ink pt-7 text-lg">
            Have supplies or a space to offer instead?{' '}
            <Link href="/contact#donor" className="tlink">Tell us about it</Link>
          </p>
        </section>

        <section className="wrap pb-[clamp(5rem,10vw,9.5rem)]">
          <Reveal as="h2" kind="lines" className="shout-lg"><Words>Before you give</Words></Reveal>
          <div className="mt-10 max-w-4xl">
            {questions.map((item, i) => (
              <Disclosure key={item.q} title={item.q} open={i === 0}>{item.a}</Disclosure>
            ))}
          </div>
        </section>
      </main>
      <DonateBar />
      <SiteFooter />
    </>
  )
}
