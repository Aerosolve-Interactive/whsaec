import { Suspense } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import SiteNav from '@/components/site/SiteNav'
import SiteFooter from '@/components/site/SiteFooter'
import Reveal from '@/components/site/Reveal'
import DonateButton from '@/components/site/DonateButton'
import { ImpactStrip, ImpactStripSkeleton } from '@/components/site/ImpactStrip'
import { HappeningNow, HappeningNowSkeleton } from '@/components/site/HappeningNow'
import Workbench, { type Build } from '@/components/site/Workbench'
import {
  GliderSheet,
  KitBoxSheet,
  PropPlaneSheet,
  RocketSheet,
  TrussSheet,
} from '@/components/drawings/BuildDrawings'
import FlightProfile from '@/components/drawings/FlightProfile'
import Rocket from '@/components/drawings/Rocket'
import SkyScene from '@/components/drawings/SkyScene'
import { MISSION } from '@/lib/site'

const steps = [
  {
    title: 'Learn',
    body: 'Start with the why: lift, drag, stability, and structures. Members study the idea before they cut a part.',
  },
  {
    title: 'Build',
    body: 'Then make it real. Members prototype, test, measure, and redesign until the thing works.',
  },
  {
    title: 'Give',
    body: 'Finished work leaves the building. It goes to kids and community groups who can use it, and the next project starts.',
  },
]

const builds: Build[] = [
  {
    name: 'Model rockets',
    line: 'Simulate the flight on a computer before building the real one.',
    learn: ['OpenRocket simulations', 'Stability', 'Technical drawings'],
    where: 'summer sessions, Unit 1, and Unit 3',
    drawing: <RocketSheet />,
  },
  {
    name: 'Rubber band planes',
    line: 'Add a propeller and a wound-up rubber band, and it pulls itself along.',
    learn: ['Basic aerodynamics', 'Balsa and foam board', 'Trying new ideas'],
    where: 'summer sessions',
    drawing: <PropPlaneSheet />,
  },
  {
    name: 'Gliders',
    line: 'Find the balance point, throw it, fix it, throw it again.',
    learn: ['Lift and drag', 'Center of gravity', 'Flight testing'],
    where: 'first builds and Unit 3',
    drawing: <GliderSheet />,
  },
  {
    name: 'Structures',
    line: 'Keep it light, and make sure it still holds the load.',
    learn: ['Structural engineering', 'Materials', 'CAD'],
    where: 'Unit 3',
    drawing: <TrussSheet />,
  },
  {
    name: 'Service projects',
    line: 'Find out what a group needs, then plan the build around it.',
    learn: ['How nonprofits work', 'Outreach', 'Running a build session'],
    where: 'Units 2 and 4',
    drawing: <KitBoxSheet />,
  },
]

const materials = [
  { name: 'Balsa and foam board', use: 'The raw stock for most of what members build' },
  { name: 'Glue and weights', use: 'Holding parts together and balancing them' },
  { name: 'Tools', use: 'Shared by members at build sessions' },
  { name: 'Take-home kits', use: 'Finished work for kids to build and keep' },
]

export default function Home() {
  return (
    <>
      <SiteNav over="ink" />
      <main id="main" className="overflow-x-clip">
        {/* ── Hero ─────────────────────────────────────────────── */}
        <section className="on-ink relative bg-ink text-paper">
          <div className="grid-ink absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)]" aria-hidden="true" />
          <div className="wrap relative pb-12 pt-28 lg:pb-14">
            <SkyScene className="pointer-events-none absolute inset-x-0 bottom-32 top-20 hidden h-[calc(100%-13rem)] w-full lg:block" />
            <div className="relative lg:min-h-[31rem]">
              <p className="mono text-balsa">Student-led youth nonprofit / Frisco, TX</p>
              <h1 className="display-xl mt-5 max-sm:text-[9vw] lg:text-[clamp(4rem,5.9vw,5.4rem)]">
                We build it.
                <br />
                Then we give it away.
              </h1>
              <p className="lede mt-8 max-w-[28rem] text-fog">
                AeroServe is where students learn aerospace engineering by building real projects
                for kids and community groups.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <DonateButton />
                <Link href="/contact" className="btn btn-line">
                  Join or partner with us
                </Link>
              </div>
            </div>
            <SkyScene crop className="pointer-events-none mt-8 w-full md:mx-auto md:w-[85%] lg:hidden" />

            <div className="mt-10 lg:mt-1">
              <Suspense fallback={<ImpactStripSkeleton />}>
                <ImpactStrip />
              </Suspense>
            </div>
          </div>
        </section>

        {/* ── Happening now ────────────────────────────────────── */}
        <section className="section" aria-labelledby="now">
          <div className="wrap">
            <h2 id="now" className="display-lg">Happening now</h2>
            <Suspense fallback={<HappeningNowSkeleton />}>
              <HappeningNow />
            </Suspense>
          </div>
        </section>

        {/* ── How it works ─────────────────────────────────────── */}
        <section className="pb-[clamp(4.5rem,9vw,8.5rem)]">
          <div className="wrap">
            <h2 className="display-lg max-w-4xl">
              How every project works
            </h2>

            <Reveal className="mt-14 hidden md:block">
              <FlightProfile className="w-full" />
            </Reveal>

            <ol className="mt-10 grid border-l-2 border-dotted border-sky md:mt-6 md:grid-cols-3 md:border-0">
              {steps.map((step) => (
                <li key={step.title} className="relative pb-10 pl-8 last:pb-0 md:pb-0 md:pl-0 md:pr-12">
                  <span
                    className="absolute -left-[9px] top-2.5 h-4 w-4 rounded-full border-[2.5px] border-ink bg-paper md:hidden"
                    aria-hidden="true"
                  />
                  <h3 className="display-md">{step.title}</h3>
                  <p className="mt-3 max-w-sm text-ink-soft">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── What members build ───────────────────────────────── */}
        <section className="on-ink section bg-ink text-paper">
          <div className="wrap">
            <h2 className="display-lg max-w-3xl">What members learn to build</h2>
            <div className="mt-12 md:mt-16">
              <Workbench builds={builds} />
            </div>
            <Link href="/curriculum" className="btn btn-line mt-10">
              Read the full curriculum
              <ArrowRight className="arrow" size={18} aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* ── Where donations go ───────────────────────────────── */}
        <section className="section bg-balsa-lo">
          <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
            <div className="lg:sticky lg:top-32 lg:self-start">
              <h2 className="display-lg">Your gift turns into parts.</h2>
              <p className="lede mt-6 max-w-md text-ink-soft">
                Donations buy the materials members build with and the kits we give to kids in our
                community. Any amount helps.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3">
                <DonateButton />
                <Link href="/donate" className="tlink inline-flex min-h-11 items-center">
                  How giving works
                </Link>
              </div>
            </div>
            <div>
              <h3 className="border-b-2 border-ink pb-3 font-semibold">What it buys</h3>
              <dl>
                {materials.map((m) => (
                  <div key={m.name} className="grid gap-1 border-b border-ink/20 py-5 sm:grid-cols-[1fr_1.2fr] sm:items-baseline sm:gap-6 md:py-7">
                    <dt className="display-sm">{m.name}</dt>
                    <dd className="text-ink-soft">{m.use}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 text-[0.9375rem] text-ink-soft">
                Zeffy processes every donation and charges us no fees, so your gift goes to kits.
              </p>
            </div>
          </div>
        </section>

        {/* ── Mission ──────────────────────────────────────────── */}
        <section id="mission" className="section scroll-mt-16">
          <div className="wrap">
            <div className="flex items-center gap-4 text-ink-mute">
              <h2 className="mono whitespace-nowrap text-ink-soft">Our mission</h2>
              <span className="dim-rule max-w-xs flex-1" aria-hidden="true" />
            </div>
            <p className="mt-8 max-w-[68rem] font-display text-[clamp(1.75rem,4.3vw,3.75rem)] font-medium leading-[1.1] tracking-[-0.038em] text-pretty">
              {MISSION}
            </p>
            <p className="mt-9 max-w-xl text-ink-soft">
              AeroServe was founded by students at Wakeland High School. Students run the meetings,
              the build sessions, and the donations.
            </p>
          </div>
        </section>

        {/* ── Get involved ─────────────────────────────────────── */}
        <section className="pb-[clamp(4.5rem,9vw,8.5rem)]" aria-labelledby="involved">
          <div className="wrap">
            <h2 id="involved" className="display-lg">Pick your way in.</h2>
            <div className="mt-12 grid gap-4 lg:grid-cols-[1.35fr_1fr] lg:grid-rows-2">
              <div className="on-ink relative overflow-hidden rounded-[1.25rem] bg-ink p-7 text-paper md:p-12 lg:row-span-2 lg:min-h-[34rem]">
                <div className="grid-ink absolute inset-0" aria-hidden="true" />
                <div className="relative flex h-full flex-col justify-between gap-16">
                  <div>
                    <h3 className="mono text-balsa">Schools, nonprofits, community groups</h3>
                    <p className="display-lg mt-5 max-w-lg">Bring real engineering to your kids.</p>
                    <p className="lede mt-5 max-w-md text-fog">
                      Tell us who you serve and we will work out kits, a build day, or a new project together.
                    </p>
                  </div>
                  <Link href="/contact#partner" className="btn btn-line self-start">
                    Plan something with us
                    <ArrowRight className="arrow" size={18} aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="sheet flex flex-col justify-between gap-8 rounded-[1.25rem] p-7 md:p-9">
                <div>
                  <h3 className="display-md">Students</h3>
                  <p className="mt-3 text-ink-soft">
                    Learn engineering by doing it, and earn volunteer hours that a second person verifies.
                  </p>
                </div>
                <Link href="/contact#student" className="btn btn-ink self-start">
                  Join AeroServe
                  <ArrowRight className="arrow" size={18} aria-hidden="true" />
                </Link>
              </div>

              <div className="flex flex-col justify-between gap-8 rounded-[1.25rem] border border-balsa bg-balsa-lo p-7 md:p-9">
                <div>
                  <h3 className="display-md">Donors</h3>
                  <p className="mt-3 text-ink-soft">Cover the materials for the next project.</p>
                </div>
                <DonateButton className="self-start" />
              </div>
            </div>
          </div>
        </section>

        {/* ── Closing ──────────────────────────────────────────── */}
        <section className="on-ink relative overflow-hidden bg-ink text-paper">
          <svg viewBox="0 0 900 420" className="absolute -right-10 bottom-0 hidden h-full lg:block" aria-hidden="true">
            <path d="M330 420C400 380 470 330 540 262" fill="none" stroke="#3fa9d9" strokeOpacity="0.7" strokeWidth="2.5" strokeDasharray="1 10" strokeLinecap="round" />
            <Rocket transform="translate(646 160) rotate(48)" />
          </svg>
          <div className="wrap relative py-[clamp(5rem,11vw,10rem)]">
            <h2 className="display-xl">Ready to launch.</h2>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <DonateButton />
              <Link href="/contact" className="btn btn-line">Get in touch</Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
