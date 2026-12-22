import { Suspense } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import SiteNav from '@/components/site/SiteNav'
import SiteFooter from '@/components/site/SiteFooter'
import Reveal from '@/components/site/Reveal'
import DonateButton from '@/components/site/DonateButton'
import { ImpactStrip, ImpactStripSkeleton } from '@/components/site/ImpactStrip'
import HeroDrawing from '@/components/drawings/HeroDrawing'
import Glider from '@/components/drawings/Glider'
import FlightProfile from '@/components/drawings/FlightProfile'
import KitDrawing from '@/components/drawings/KitDrawing'
import { AssembleStep, CustomizeStep, FinStep, FlyStep } from '@/components/drawings/StepDrawings'
import { MISSION } from '@/lib/site'

const steps = [
  {
    title: 'Learn',
    body: 'Members work through real aerospace fundamentals: lift, drag, stability, and structures. The first question is always why something flies.',
  },
  {
    title: 'Build',
    body: 'Then it becomes something you can hold. Members prototype, throw it, measure, move the balance point, and redesign until it flies.',
  },
  {
    title: 'Donate',
    body: 'Finished glider kits go to preteens and teens who rarely get hands-on engineering. They do the last part of the build themselves.',
  },
]

const kidSteps = [
  { title: 'Assemble', body: 'Slot the wing and tail onto the fuselage.', Drawing: AssembleStep },
  { title: 'Center the fin', body: 'Line it up straight, or the glider turns.', Drawing: FinStep },
  { title: 'Customize', body: 'Color it, name it, make it theirs.', Drawing: CustomizeStep },
  { title: 'Test-fly', body: 'Launch, watch, adjust, launch again.', Drawing: FlyStep },
]

const topics = [
  { name: 'Lift and drag', body: 'What holds a wing up, and what slows it down.', where: 'Unit 1' },
  { name: 'Stability and center of gravity', body: 'Find the balance point, then move it on purpose.', where: 'Unit 1' },
  { name: 'CAD and technical drawings', body: 'Read a drawing well enough to build from it.', where: 'Unit 1' },
  { name: 'Materials and structures', body: 'Balsa, foam board, and where each one breaks.', where: 'Unit 3' },
  { name: 'Flight testing', body: 'Throw, measure, change one thing, throw again.', where: 'Every build' },
  { name: 'Leadership and service', body: 'Plan a service project and run a build session.', where: 'Units 2, 4' },
]

const materials = [
  { name: 'Balsa and foam board', use: 'The airframe: wing, tail, and fuselage' },
  { name: 'Glue', use: 'Every joint in the build' },
  { name: 'Weights', use: 'Nose balance, so it glides instead of stalling' },
  { name: 'Tools', use: 'Shared by members at build sessions' },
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
            <p className="mono text-balsa">Student-led youth nonprofit / Frisco, TX</p>
            <h1 className="display-xl mt-5">
              We build gliders.
              <br />
              Kids make them fly.
            </h1>

            <div className="mt-8 grid lg:mt-6 lg:grid-cols-[minmax(0,29.5rem)_1fr] lg:gap-6">
              <div className="lg:pt-6">
                <p className="lede text-fog">
                  AeroServe members learn aerospace engineering, build real glider kits, and donate
                  them to young people who finish and fly their own.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <DonateButton />
                  <Link href="/contact" className="btn btn-line">
                    Join or partner with us
                  </Link>
                </div>
              </div>
              <HeroDrawing className="pointer-events-none mt-10 w-full md:max-lg:mx-auto md:max-lg:w-[88%] lg:-mt-4 lg:ml-auto lg:max-w-[45rem]" />
            </div>

            <div className="mt-10 lg:mt-1">
              <Suspense fallback={<ImpactStripSkeleton />}>
                <ImpactStrip />
              </Suspense>
            </div>
          </div>
        </section>

        {/* ── How it works ─────────────────────────────────────── */}
        <section className="section">
          <div className="wrap">
            <h2 className="display-lg max-w-4xl">
              {['Learn it.', 'Build it.', 'Give it away.'].map((line) => (
                <span key={line} className="inline-block whitespace-pre">
                  {line}{' '}
                </span>
              ))}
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

        {/* ── Featured project ─────────────────────────────────── */}
        <section className="pb-[clamp(4.5rem,9vw,8.5rem)]">
          <div className="wrap">
            <article className="overflow-hidden rounded-[1.25rem] border border-line bg-paper-hi">
              <div className="grid lg:grid-cols-[1.25fr_1fr]">
                <div className="grid-paper relative bg-balsa-lo p-4 md:p-8">
                  <KitDrawing className="mx-auto w-full max-w-2xl" numbers={false} />
                  <p className="mono mt-4 text-ink-soft">
                    Fig. 01 / AS-2 glider kit
                  </p>
                </div>
                <div className="flex flex-col justify-center p-7 md:p-12">
                  <p className="pill self-start bg-ink text-paper">Ongoing</p>
                  <h2 className="display-lg mt-5">Glider Build &amp; Donate</h2>
                  <p className="mt-5 text-ink-soft">
                    Our first project, and still the main one. Members design the glider, cut and
                    test the parts, and pack kits for preteens, teens, and community partners. We
                    leave the best part undone on purpose.
                  </p>
                  <Link href="/projects" className="tlink mt-7 inline-flex min-h-11 items-center gap-2 self-start">
                    See the full project
                    <ArrowRight size={18} aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="border-t border-line p-7 md:p-12">
                <h3 className="display-sm">What each kid does with a kit</h3>
                <ol className="mt-8 grid grid-cols-2 gap-x-5 gap-y-9 lg:grid-cols-4 lg:gap-x-8">
                  {kidSteps.map(({ title, body, Drawing }) => (
                    <li key={title}>
                      <Drawing />
                      <p className="mt-4 font-semibold">{title}</p>
                      <p className="text-[0.9375rem] leading-normal text-ink-soft">{body}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </article>
          </div>
        </section>

        {/* ── Curriculum index ─────────────────────────────────── */}
        <section className="on-ink section bg-ink text-paper">
          <div className="wrap">
            <h2 className="display-lg max-w-3xl">What members can explain by the end.</h2>
            <ul className="mt-12 md:mt-16">
              {topics.map((topic) => (
                <li
                  key={topic.name}
                  className="group grid gap-x-8 gap-y-1 border-t border-paper/20 py-5 md:grid-cols-[1.25fr_1.2fr_7rem] md:items-baseline md:py-6"
                >
                  <h3 className="display-md transition-transform duration-300 group-hover:md:translate-x-2">
                    {topic.name}
                  </h3>
                  <p className="text-fog">{topic.body}</p>
                  <p className="mono text-balsa md:text-right">{topic.where}</p>
                </li>
              ))}
            </ul>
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
                Donations buy the materials in every glider and kit we give to kids in our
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
              <h3 className="border-b-2 border-ink pb-3 font-semibold">Parts list</h3>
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
                    <p className="display-lg mt-5 max-w-lg">Put glider kits in front of your kids.</p>
                    <p className="lede mt-5 max-w-md text-fog">
                      Tell us who you serve and we will work out kits or a build day together.
                    </p>
                  </div>
                  <Link href="/contact#partner" className="btn btn-line self-start">
                    Request glider kits
                    <ArrowRight className="arrow" size={18} aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="sheet flex flex-col justify-between gap-8 rounded-[1.25rem] p-7 md:p-9">
                <div>
                  <h3 className="display-md">Students</h3>
                  <p className="mt-3 text-ink-soft">
                    Build things that fly and earn volunteer hours that a second person verifies.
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
                  <p className="mt-3 text-ink-soft">Cover the balsa, glue, and weights for the next batch.</p>
                </div>
                <DonateButton className="self-start" />
              </div>
            </div>
          </div>
        </section>

        {/* ── Closing ──────────────────────────────────────────── */}
        <section className="on-ink relative overflow-hidden bg-ink text-paper">
          <svg viewBox="0 0 900 420" className="absolute -right-10 bottom-0 hidden h-[88%] lg:block" aria-hidden="true">
            <path d="M0 410C200 400 330 330 470 250" fill="none" stroke="#3fa9d9" strokeOpacity="0.7" strokeWidth="2.5" strokeDasharray="1 10" strokeLinecap="round" />
            <Glider view={{ azimuth: 22, elevation: 30, pitch: 14, bank: -10, scale: 0.72, origin: [640, 175] }} />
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
