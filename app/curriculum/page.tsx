import type { CSSProperties } from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import Reveal from '@/components/motion/Reveal'
import SiteNav from '@/components/site/SiteNav'
import Cover from '@/components/site/Cover'
import SiteFooter from '@/components/site/SiteFooter'
import { stages } from '@/lib/curriculum'
import { pageMeta } from '@/lib/meta'
import SeasonIndex from './SeasonIndex'

export const revalidate = 86400

export const metadata: Metadata = pageMeta({
  title: 'Curriculum',
  path: '/curriculum',
  description:
    'What AeroServe members learn across the year: lift and drag, technical drawings, OpenRocket simulations, builds, and running a service project.',
})

// `sure` and `maybe` are the hours the bars draw. Keep them the same as `value`.
const commitment = [
  { value: 'About 30 hours', label: 'Weekly meetings', sure: 30, maybe: 0 },
  { value: '28 to 40 hours', label: 'Four build sessions', sure: 28, maybe: 12 },
  { value: 'Up to 10 hours', label: 'Summer, optional', sure: 0, maybe: 10 },
]

/** One block per hour, on a scale of 40. */
const Hours = ({ count, className }: { count: number; className: string }) =>
  count > 0 && <span className={className} style={{ width: `${(count / 40) * 100}%`, '--n': count } as CSSProperties} />

const seasons = stages.map((s) => ({ id: s.id, label: s.season }))

export default function CurriculumPage() {
  return (
    <>
      <SiteNav />
      <main id="main">
        <Cover title="What members learn" />
        <section className="wrap pt-10 md:pt-16">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
            <p className="lede max-w-xl">
              An active member puts in about 70 hours a year. You start with a first build. By spring
              you could be running the session.
            </p>
            <dl>
              {commitment.map((c, i) => (
                <div key={c.label} className="grid grid-cols-2 border-t border-line py-3.5 text-lg last:border-b">
                  <dt>{c.label}</dt>
                  <dd className="font-semibold tabular-nums">{c.value}</dd>
                  <Reveal as="dd" kind="wipe" i={i} className="hours-bar col-span-2 mt-2.5" aria-hidden="true">
                    <Hours count={c.sure} className="bg-ink" />
                    <Hours count={c.maybe} className="bg-sky-field" />
                  </Reveal>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <div className="pt-[clamp(4rem,7vw,6rem)]">
          <SeasonIndex seasons={seasons} />
          <div className="wrap pb-[clamp(5rem,10vw,9.5rem)] pt-14 md:pt-20">
            <div className="rail-scroll relative pl-6 md:pl-10">
              <span className="rail" aria-hidden="true" />
              {stages.map((stage) => (
                <section key={stage.title} id={stage.id} className="scroll-mt-12 grid gap-x-12 gap-y-2 pb-16 last:pb-0 md:pb-24 lg:grid-cols-[1fr_2fr]">
                  <div className="pb-4">
                    <h2 className="shout-lg">{stage.season}</h2>
                    {stage.months && <p className="mt-2 text-ink-soft">{stage.months}</p>}
                  </div>
                  <div>
                    {stage.units.map((unit) => (
                      <Reveal kind="row" key={unit.name} className="rule grid gap-x-12 gap-y-4 py-7 md:grid-cols-2">
                        <div>
                          <h3 className="title-lg">{unit.name}</h3>
                          <p className="mt-2 text-lg leading-normal">{unit.description}</p>
                          <p className="mt-2 text-ink-soft">{unit.time}</p>
                        </div>
                        <ul className="space-y-1.5 text-lg leading-normal">
                          {unit.topics.map((topic) => (
                            <li key={topic}>{topic}</li>
                          ))}
                        </ul>
                      </Reveal>
                    ))}
                  </div>
                </section>
              ))}
            </div>
            <p className="lede mt-16 border-t border-line pt-8 md:mt-24">
              Want to learn this with us?{' '}
              <Link href="/contact#student" className="tlink">Join AeroServe</Link>
            </p>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
