import { Suspense } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import SiteNav from '@/components/site/SiteNav'
import SiteFooter from '@/components/site/SiteFooter'
import DonateButton from '@/components/site/DonateButton'
import { FeaturedProject, FeaturedProjectSkeleton } from '@/components/site/FeaturedProject'
import { ImpactStrip, ImpactStripSkeleton } from '@/components/site/ImpactStrip'

const steps = [
  {
    title: 'Learn',
    body: 'We meet through the school year and work on lift, drag, balance, and reading technical drawings.',
  },
  {
    title: 'Build',
    body: 'We plan two long build sessions each semester, 7 to 10 hours apiece. We test what we make and redo it until it flies.',
  },
  {
    title: 'Give',
    body: 'What we finish goes to kids and community groups. Then we pick the next thing to build.',
  },
]

const people = [
  {
    who: 'Students',
    what: 'Come to a meeting and build something. You earn volunteer hours, and an officer checks every one.',
    link: 'Join AeroServe',
    href: '/contact#student',
  },
  {
    who: 'Schools and nonprofits',
    what: 'Tell us who your kids are and how many. We will write back within a few days to plan it with you.',
    link: 'Ask for kits',
    href: '/contact#partner',
  },
  {
    who: 'Donors',
    what: 'Read what a gift pays for before you give one.',
    link: 'See what gifts buy',
    href: '/donate',
  },
]

export default function Home() {
  return (
    <>
      <SiteNav />
      <main id="main">
        {/* Hero: type and color only */}
        <section className="on-sky bg-sky-field">
          <div className="wrap flex flex-col items-center justify-center py-14 text-center md:py-20 lg:min-h-[min(82dvh,52rem)]">
            {/* Two lines, or four on a phone, always broken between phrases. */}
            <h1 className="shout-hero md:whitespace-nowrap">
              <span className="block"><span className="max-md:block">Built by </span>students. </span>
              <span className="block"><span className="max-md:block">Flown </span>by kids.</span>
            </h1>
            <p className="lede mt-8 max-w-xl text-balance font-medium md:mt-10">
              <span className="sm:block">We are students in Frisco, Texas. </span>
              We build glider kits and give them to kids.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
              <DonateButton />
              <Link href="/contact" className="tlink inline-flex min-h-11 items-center">Join or partner</Link>
            </div>
          </div>
        </section>

        <Suspense fallback={<ImpactStripSkeleton />}>
          <ImpactStrip />
        </Suspense>

        {/* Current project */}
        <section aria-labelledby="project">
          <Suspense fallback={<FeaturedProjectSkeleton />}>
            <FeaturedProject />
          </Suspense>
        </section>

        {/* How it works. Keeps the #mission anchor that is already linked to. */}
        <section id="mission" className="section -scroll-mt-8 bg-paper-lo">
          <div className="wrap">
            <h2 className="title-lg max-w-3xl">
              AeroServe was started by students at Wakeland High School, and students run it.
            </h2>
            <ol className="mt-10 grid gap-x-10 gap-y-12 md:mt-16 md:grid-cols-3">
              {steps.map((step) => (
                <li key={step.title}>
                  <h3 className="shout-xl md:text-[clamp(4rem,9.4vw,9rem)]">{step.title}</h3>
                  <p className="mt-5 max-w-sm text-lg leading-normal">{step.body}</p>
                </li>
              ))}
            </ol>
            <Link href="/curriculum" className="tlink mt-10 inline-flex min-h-11 items-center text-lg">See the full curriculum</Link>
          </div>
        </section>

        {/* Donate: the one dark block */}
        <section className="on-dark section bg-ink text-white">
          <div className="wrap">
            <h2 className="shout-xl">
              <span className="block">You buy the balsa.</span> <span className="block text-sky-field">We do the rest.</span>
            </h2>
            <div className="mt-10 flex flex-wrap items-end justify-between gap-x-12 gap-y-8 md:mt-16">
              <p className="lede max-w-xl">
                Gifts pay for balsa, foam board, glue, weights, and tools. We turn them into kits and
                give the kits away.
              </p>
              <DonateButton />
            </div>
          </div>
        </section>

        {/* Join or partner */}
        <section className="wrap section">
          <h2 className="shout-lg">Come build with us.</h2>
          <ul className="mt-10 md:mt-14">
            {people.map((p) => (
              <li key={p.who} className="border-t-[3px] border-ink last:border-b-[3px]">
                <Link
                  href={p.href}
                  className="group grid gap-x-12 gap-y-3 py-7 transition-colors hover:bg-sky-field md:px-5 md:py-9 lg:grid-cols-[1.1fr_1fr_15rem] lg:items-center focus-visible:bg-sky-field"
                >
                  <h3 className="shout-md">{p.who}</h3>
                  <p className="text-lg leading-normal">{p.what}</p>
                  <span className="flex items-center gap-2.5 text-lg font-semibold underline decoration-1 underline-offset-4 lg:justify-self-end">
                    {p.link}
                    <ArrowRight size={20} aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
