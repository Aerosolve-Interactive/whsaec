import type { Metadata } from 'next'
import Link from 'next/link'
import SiteNav from '@/components/site/SiteNav'
import SiteFooter from '@/components/site/SiteFooter'
import Photo from '@/components/site/Photo'
import { stages } from '@/lib/curriculum'
import { pageMeta } from '@/lib/meta'

export const revalidate = 86400

export const metadata: Metadata = pageMeta({
  title: 'Curriculum',
  path: '/curriculum',
  description:
    'What AeroServe members learn across the year: lift and drag, technical drawings, OpenRocket simulations, builds, and running a service project.',
})

const commitment = [
  { value: 'About 30 hours', label: 'Weekly meetings' },
  { value: '28 to 40 hours', label: 'Four build sessions' },
  { value: 'Up to 10 hours', label: 'Summer, optional' },
]

export default function CurriculumPage() {
  return (
    <>
      <SiteNav />
      <main id="main">
        <section className="wrap pb-12 pt-10 md:pb-16 md:pt-16">
          <h1 className="shout-xl">What members learn</h1>
          <div className="mt-8 grid gap-10 md:mt-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
            <p className="lede max-w-xl">
              An active member puts in about 70 hours a year. You start with a first build. By spring
              you could be running the session.
            </p>
            <dl>
              {commitment.map((c) => (
                <div key={c.label} className="grid grid-cols-2 border-t border-line py-3.5 text-lg last:border-b">
                  <dt>{c.label}</dt>
                  <dd className="font-semibold tabular-nums">{c.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <Photo name="build" className="aspect-[4/5] sm:aspect-[2/1]" sizes="100vw" />

        <div className="wrap section">
          {stages.map((stage) => (
            <section key={stage.title} className="grid gap-x-12 gap-y-2 pb-16 last:pb-0 md:pb-24 lg:grid-cols-[1fr_2.6fr]">
              <div className="pb-4">
                <h2 className="shout-md">{stage.season}</h2>
                {stage.months && <p className="mt-2 text-ink-soft">{stage.months}</p>}
              </div>
              <div>
                {stage.units.map((unit) => (
                  <div key={unit.name} className="grid gap-x-12 gap-y-4 border-t border-line py-7 md:grid-cols-2">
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
                  </div>
                ))}
              </div>
            </section>
          ))}
          <p className="lede mt-4 border-t border-line pt-8 md:mt-0">
            Want to learn this with us?{' '}
            <Link href="/contact#student" className="tlink">Join AeroServe</Link>
          </p>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
