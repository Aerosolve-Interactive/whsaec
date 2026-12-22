import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import SiteNav from '@/components/site/SiteNav'
import SiteFooter from '@/components/site/SiteFooter'
import { stages } from '@/lib/curriculum'
import { pageMeta } from '@/lib/meta'

export const revalidate = 86400

export const metadata: Metadata = pageMeta({
  title: 'Curriculum',
  path: '/curriculum',
  description:
    'What AeroServe members learn: lift and drag, technical drawings, OpenRocket simulations, glider and rocket builds, and how to run a service project.',
})

const commitment = [
  { value: '~30', unit: 'hrs/yr', label: 'Weekly meetings' },
  { value: '28-40', unit: 'hrs/yr', label: 'Four quarterly builds' },
  { value: '10', unit: 'hrs max', label: 'Optional summer sessions' },
]

export default function CurriculumPage() {
  return (
    <>
      <SiteNav over="ink" />
      <main id="main" className="overflow-x-clip">
        <section className="on-ink relative bg-ink text-paper">
          <div className="grid-ink absolute inset-0" aria-hidden="true" />
          <div className="wrap relative pb-14 pt-32 md:pb-20 md:pt-44">
            <h1 className="display-xl max-w-5xl">First build to build lead.</h1>
            <p className="lede mt-7 max-w-xl text-fog">
              A plan that takes members from a first build to running the build session.
              Every semester builds on the last.
            </p>

            <div className="mt-14 grid gap-10 md:mt-20 md:grid-cols-[1.1fr_2fr] md:items-end">
              <p>
                <span className="block font-mono text-[clamp(4rem,9vw,7.5rem)] leading-[0.85] tracking-[-0.08em]">~70</span>
                <span className="mt-4 block text-fog">hours a year for an active member</span>
              </p>
              <dl className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                {commitment.map((c) => (
                  <div key={c.label} className="flex flex-col-reverse border-l border-paper/25 pl-4">
                    <dt className="mt-1 text-[0.9375rem] text-fog">{c.label}</dt>
                    <dd className="font-mono text-2xl tracking-[-0.04em]">
                      {c.value} <span className="text-sm tracking-normal text-fog">{c.unit}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <ol className="wrap">
          {stages.map((stage) => (
            <li
              key={stage.title}
              className="grid gap-8 border-b border-line py-16 last:border-0 md:py-24 lg:grid-cols-[minmax(0,23rem)_1fr] lg:gap-16"
            >
              <div className="lg:sticky lg:top-28 lg:self-start">
                <p className="mono text-ink-soft">
                  {stage.months ? `${stage.season} / ${stage.months}` : stage.season}
                </p>
                <h2 className="display-lg mt-3 lg:text-[2.75rem]">{stage.title}</h2>
              </div>
              <div className="space-y-14">
                {stage.units.map((unit) => (
                  <section key={unit.name}>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                      <h3 className="display-md">{unit.name}</h3>
                      <p className="font-mono text-sm text-ink-soft">{unit.time}</p>
                    </div>
                    <p className="mt-3 max-w-2xl text-ink-soft">{unit.description}</p>
                    <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                      {unit.topics.map((topic) => (
                        <li key={topic} className="rounded-[0.625rem] bg-paper-lo px-4 py-3 font-medium leading-snug">
                          {topic}
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
            </li>
          ))}
        </ol>

        <section className="bg-balsa-lo">
          <div className="wrap flex flex-col gap-8 py-20 md:flex-row md:items-center md:justify-between md:py-28">
            <div>
              <h2 className="display-lg">Start with one build.</h2>
              <p className="lede mt-4 max-w-lg text-ink-soft">
                Send us a note and we will tell you how to get involved.
              </p>
            </div>
            <Link href="/contact#student" className="btn btn-ink self-start md:self-auto">
              Join AeroServe
              <ArrowRight className="arrow" size={18} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
