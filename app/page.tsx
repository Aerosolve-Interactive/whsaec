import { Suspense } from 'react'
import Link from 'next/link'
import SiteNav from '@/components/site/SiteNav'
import SiteFooter from '@/components/site/SiteFooter'
import DonateButton from '@/components/site/DonateButton'
import Photo from '@/components/site/Photo'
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
    link: 'Ask for kits or a build day',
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
        {/* Hero */}
        <section className="on-dark relative flex min-h-[calc(100dvh-4rem)] flex-col justify-end bg-ink text-bone">
          <Photo name="hero" className="absolute! inset-0" sizes="100vw" priority />
          {/* Keeps the type readable over whatever photo is here. */}
          <div className="absolute inset-0 bg-linear-to-t from-ink/80 to-transparent to-75%" aria-hidden="true" />
          <div className="wrap relative pb-10 pt-40 md:pb-14">
            <h1 className="shout-xl">
              Built by students.
              <br />
              Flown by kids.
            </h1>
            <div className="mt-7 flex flex-col gap-7 md:mt-9 lg:flex-row lg:items-end lg:justify-between">
              <p className="lede max-w-xl">
                We are students in Frisco, Texas. We build glider kits and give them to kids.
              </p>
              <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
                <DonateButton />
                <Link href="/contact" className="tlink inline-flex min-h-11 items-center">Join or partner</Link>
              </div>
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
        <section id="mission" className="section scroll-mt-12">
          <div className="wrap grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
            <Photo name="build" className="aspect-[3/2] self-start lg:aspect-square" sizes="(min-width: 64rem) 52vw, 100vw" />
            <div>
              <h2 className="shout-lg">We learn&nbsp;it, build&nbsp;it, and give it&nbsp;away.</h2>
              <ol className="mt-10 md:mt-14">
                {steps.map((step, i) => (
                  <li key={step.title} className="grid grid-cols-[2.5rem_1fr] border-t border-line py-7">
                    <span className="title-lg text-ink-soft">{i + 1}</span>
                    <div>
                      <h3 className="title-lg">{step.title}</h3>
                      <p className="mt-2 text-lg leading-normal">{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="border-t border-line pt-7 text-ink-soft">
                AeroServe was started by students at Wakeland High School, and students run it.{' '}
                <Link href="/curriculum" className="tlink">See the full curriculum</Link>
              </p>
            </div>
          </div>
        </section>

        {/* Donate: the one dark block */}
        <section className="on-dark bg-ink text-bone">
          <div className="grid lg:grid-cols-[1.35fr_1fr]">
            <Photo name="handoff" className="aspect-[3/2] lg:aspect-auto lg:min-h-[44rem]" sizes="(min-width: 64rem) 58vw, 100vw" />
            <div className="flex flex-col justify-center px-5 py-14 md:px-10 lg:px-16">
              <h2 className="shout-lg">
                <span className="block">You buy the balsa.</span> <span className="block">We do the rest.</span>
              </h2>
              <p className="lede mt-6 max-w-md">
                Gifts pay for balsa, foam board, glue, weights, and tools. We turn them into kits and
                give the kits away.
              </p>
              <DonateButton className="mt-9 self-start" />
            </div>
          </div>
        </section>

        {/* Join or partner */}
        <section className="section">
          <div className="wrap">
            <h2 className="shout-lg">Come build with us.</h2>
            <Photo name="group" className="mt-10 aspect-[4/3] md:mt-14 md:aspect-[2/1]" sizes="(min-width: 90rem) 85rem, 100vw" />
            <ul className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-3">
              {people.map((p) => (
                <li key={p.who} className="flex flex-col items-start">
                  <h3 className="title-lg">{p.who}</h3>
                  <p className="mb-3 mt-2 text-lg leading-normal">{p.what}</p>
                  <Link href={p.href} className="tlink mt-auto inline-flex min-h-11 items-center text-lg">{p.link}</Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
