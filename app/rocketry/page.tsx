import type { Metadata } from 'next'
import Link from 'next/link'
import SiteNav from '@/components/site/SiteNav'
import SiteFooter from '@/components/site/SiteFooter'
import { pageMeta } from '@/lib/meta'
import { ARC, OCTANE } from '@/lib/octane'

export const revalidate = 86400

export const metadata: Metadata = pageMeta({
  title: 'Octane Rocketry',
  path: '/rocketry',
  description:
    'Octane Rocketry is a first-year student team in the 2027 American Rocketry Challenge, supported by AeroServe. The team is looking for mentors and funding.',
  image: { url: '/og-rocketry.png', alt: 'Octane Rocketry. A first-year team in the American Rocketry Challenge.' },
})

function MentorButton({ className }: { className: string }) {
  return (
    <Link href="/contact#mentor" className={`btn ${className}`}>
      Become our mentor
    </Link>
  )
}

function DonateToTeam({ className }: { className: string }) {
  const label = 'Donate to the team'
  if (!OCTANE.donateUrl) {
    return <Link href="/contact#octane-donor" className={`btn ${className}`}>{label}</Link>
  }
  return (
    <a href={OCTANE.donateUrl} target="_blank" rel="noopener noreferrer" className={`btn ${className}`}>
      {label}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}

const NewTab = () => <span className="sr-only"> (opens in a new tab)</span>

export default function RocketryPage() {
  return (
    <>
      <SiteNav />
      <main id="main">
        {/* Who they are and the two things they need */}
        <section className="on-dark bg-ink text-white">
          <div className="wrap flex flex-col items-center justify-center py-14 text-center md:py-16 lg:min-h-[calc(100dvh-4rem)]">
            <h1 className="shout-team">
              <span className="block">Octane </span>
              <span className="block text-sky-field">Rocketry</span>
            </h1>
            <p className="lede mt-8 max-w-2xl text-balance font-medium md:mt-10">
              We are a first-year team of six, supported by AeroServe. We are building a rocket for the{' '}
              {ARC.season} American Rocketry Challenge, and we need mentors and funding.
            </p>
            <div className="mt-8 flex w-full flex-wrap justify-center gap-3">
              <MentorButton className="btn-ink max-sm:w-full" />
              <DonateToTeam className="btn-line text-ink max-sm:w-full" />
            </div>
            <a
              href={OCTANE.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="tlink mt-5 inline-flex min-h-11 items-center"
            >
              Follow {OCTANE.instagram.handle} on Instagram
              <NewTab />
            </a>
          </div>
        </section>

        {/* The target every team flies for */}
        <section className="on-sky bg-sky-field">
          <div className="wrap section">
            <h2 className="shout-xl">What our rocket has to do</h2>
            <dl className="mt-12 grid md:mt-20 md:grid-cols-2">
              {ARC.targets.map((t) => (
                <div
                  key={t.unit}
                  className="border-t-[3px] border-ink py-8 last:border-b-[3px] md:py-12 md:nth-last-2:border-b-[3px] md:odd:border-r-[3px] md:odd:pr-10 md:even:pl-10"
                >
                  <dt className="font-display font-extrabold uppercase leading-[0.8] [font-stretch:75%] [word-spacing:0.09em]">
                    <span className="whitespace-nowrap text-[clamp(5.5rem,12.5vw,12rem)] tracking-[-0.03em]">{t.figure}</span>{' '}
                    <span className="block pt-3 text-[clamp(1.875rem,3.2vw,2.875rem)] leading-none">{t.unit}</span>
                  </dt>
                  <dd className="mt-5 max-w-md text-lg leading-normal">{t.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* The competition */}
        <section className="wrap section">
          <h2 className="shout-xl max-[22.4rem]:text-[3.4rem]">The American Rocketry Challenge</h2>
          <div className="mt-10 grid gap-x-20 gap-y-14 md:mt-16 lg:grid-cols-2">
            <div className="max-w-xl space-y-5 text-lg leading-normal">
              <p>
                ARC is a national contest for students in grades 6 to 12. Teams of 3 to 10 design, build, and
                fly their own rocket, and every team aims for the same target.
              </p>
              <p>
                The 100 best teams go to the National Finals, where the top 10 share $100,000 in prizes. The
                Aerospace Industries Association and the National Association of Rocketry run it.
              </p>
              <p className="flex flex-wrap gap-x-8">
                <a href={ARC.url} target="_blank" rel="noopener noreferrer" className="tlink inline-flex min-h-11 items-center">
                  Visit the ARC website
                  <NewTab />
                </a>
                <a href={ARC.rulesUrl} target="_blank" rel="noopener noreferrer" className="tlink inline-flex min-h-11 items-center">
                  Read the {ARC.season} handbook
                  <NewTab />
                </a>
              </p>
            </div>
            <div>
              <h3 className="title-lg">Our {ARC.season} season</h3>
              <dl className="mt-5">
                {ARC.dates.map((d) => (
                  <div key={d.when} className="grid gap-x-6 gap-y-1 border-t border-ink py-5 text-lg leading-normal last:border-b sm:grid-cols-[9rem_1fr]">
                    <dt className="font-semibold">{d.when}</dt>
                    <dd>{d.what}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* The two asks, side by side */}
        <section aria-label="Help the team" className="bg-paper-lo">
          <div className="wrap grid lg:grid-cols-2">
            <div className="flex flex-col items-start py-16 md:py-24 lg:border-r-[3px] lg:border-ink lg:pr-14">
              <h2 className="shout-xl lg:text-[clamp(5rem,8.6vw,8.5rem)]">Mentor us</h2>
              <p className="mt-7 max-w-lg text-lg leading-normal">
                This is our first season. If you have built or flown rockets, we want to learn from you. You
                give advice and answer questions. ARC rules say students do all of the designing, building,
                and flying.
              </p>
              <div className="mt-8 max-sm:w-full lg:mt-auto lg:pt-10">
                <MentorButton className="btn-ink max-sm:w-full" />
              </div>
            </div>
            <div className="flex flex-col items-start py-16 max-lg:border-t-[3px] max-lg:border-ink md:py-24 lg:pl-14">
              <h2 className="shout-xl lg:text-[clamp(5rem,8.6vw,8.5rem)]">Fund us</h2>
              <p className="mt-7 max-w-lg text-lg leading-normal">
                ARC says entry, motors, and parts cost a team $800 to $1,200 for the season. Making the finals
                adds a $395 fee and the trip to Virginia.
              </p>
              <p className="mt-4 max-w-lg text-lg leading-normal">
                Please use this button for the rocket. The Donate button at the top of the page pays for
                AeroServe&rsquo;s STEM kits.
              </p>
              <div className="mt-8 max-sm:w-full lg:mt-auto lg:pt-10">
                <DonateToTeam className="btn-ink max-sm:w-full" />
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
