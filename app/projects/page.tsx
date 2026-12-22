import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import SiteNav from '@/components/site/SiteNav'
import SiteFooter from '@/components/site/SiteFooter'
import DonateButton from '@/components/site/DonateButton'
import OrthoSheet from '@/components/drawings/OrthoSheet'
import { pageMeta } from '@/lib/meta'

export const revalidate = 86400

export const metadata: Metadata = pageMeta({
  title: 'Projects',
  path: '/projects',
  description:
    'Glider Build & Donate: AeroServe members in Frisco, TX design, build, and donate glider kits that kids assemble, balance, and fly themselves.',
})

const titleBlock = [
  { label: 'Status', value: 'Ongoing' },
  { label: 'Started', value: 'Spring 2025' },
  { label: 'Built by', value: 'AeroServe student members' },
  { label: 'Made for', value: 'Preteens, teens, and community partners' },
]

const chapters = [
  {
    title: 'What members build',
    body: [
      'A catapult glider, from drawing to finished kit. Members cut the wing, tail, and fuselage, add nose weight, and fly it until the glide is flat and straight.',
      'This was our first project as a club. It teaches basic aerodynamics and hands-on fabrication, and it ends with giving the thing away.',
    ],
  },
  {
    title: 'What kids do',
    body: [
      'A kit arrives with the last steps still to do. Kids assemble the glider, center the fin, customize it, and test-fly it.',
      'If it dives, they move weight back. If it stalls, they add weight up front. That is flight testing, and it is theirs.',
    ],
  },
  {
    title: 'What happens next',
    body: [
      'We are looking for nonprofits, schools, and community groups in and around Frisco to receive kits or host a build day.',
    ],
  },
]

export default function ProjectsPage() {
  return (
    <>
      <SiteNav />
      <main id="main" className="overflow-x-clip">
        <section className="wrap pb-14 pt-32 md:pb-20 md:pt-44">
          <h1 className="display-xl">Projects</h1>
          <p className="lede mt-6 max-w-xl text-ink-soft">
            Each project starts as a drawing and ends in someone else&rsquo;s hands. Here is what is
            on the workbench.
          </p>
        </section>

        {/* ── Glider Build & Donate ────────────────────────────── */}
        <article className="wrap">
          <div className="overflow-hidden rounded-[1.25rem] border-[1.5px] border-ink bg-paper-hi">
            <div className="grid lg:grid-cols-[1.35fr_1fr]">
              <div className="grid-paper border-b-[1.5px] border-ink p-4 md:p-10 lg:border-b-0 lg:border-r-[1.5px]">
                <OrthoSheet className="mx-auto w-full max-w-[44rem]" />
              </div>
              {/* Title block, as on a real drawing sheet */}
              <div className="flex flex-col">
                <div className="flex-1 p-7 md:p-10">
                  <p className="mono text-ink-soft">Fig. 01 / AS-2 glider</p>
                  <h2 className="display-lg mt-4">Glider Build &amp; Donate</h2>
                  <p className="lede mt-6 text-ink-soft">
                    Members design, build, and donate handcrafted gliders to kids in the community.
                  </p>
                </div>
                <dl>
                  {titleBlock.map((row) => (
                    <div key={row.label} className="grid grid-cols-[6.5rem_1fr] border-t-[1.5px] border-ink md:grid-cols-[8rem_1fr]">
                      <dt className="mono border-r-[1.5px] border-ink px-4 py-4 text-ink-soft md:px-6">{row.label}</dt>
                      <dd className="px-4 py-3.5 font-semibold leading-snug md:px-6">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>

          <div className="section grid gap-x-16 gap-y-12 lg:grid-cols-[1fr_1fr_0.8fr]">
            {chapters.map((c) => (
              <section key={c.title}>
                <h3 className="display-md">{c.title}</h3>
                {c.body.map((p) => (
                  <p key={p} className="mt-4 text-ink-soft">{p}</p>
                ))}
                {c.title === 'What happens next' && (
                  <Link href="/contact#partner" className="btn btn-ink mt-7">
                    Request glider kits
                    <ArrowRight className="arrow" size={18} aria-hidden="true" />
                  </Link>
                )}
              </section>
            ))}
          </div>
        </article>

        {/* ── Next build ───────────────────────────────────────── */}
        <section className="wrap pb-[clamp(4.5rem,9vw,8.5rem)]">
          <div className="grid items-center gap-8 rounded-[1.25rem] border-2 border-dashed border-ink/35 p-7 md:grid-cols-[1fr_1.1fr] md:p-12">
            <svg viewBox="0 0 420 200" className="w-full max-w-md text-ink/60" fill="none" stroke="currentColor" strokeWidth="1.6" strokeDasharray="6 6" strokeLinejoin="round" aria-hidden="true">
              <path d="M30 104H372C388 104 396 98 398 92 392 84 380 82 364 82H200L40 90Z" />
              <path d="M44 90 34 44H64L92 87" />
              <path d="M10 160H410M210 20V188" strokeDasharray="14 5 3 5" strokeWidth="1" />
            </svg>
            <div>
              <h2 className="display-md">The next build is in development.</h2>
              <p className="mt-4 max-w-lg text-ink-soft">
                New builds are added as members finish design and testing. We will post it here when
                it flies. If your organization has a need we could build for, tell us.
              </p>
              <Link href="/contact#partner" className="tlink mt-5 inline-flex min-h-11 items-center">
                Suggest a project
              </Link>
            </div>
          </div>
        </section>

        <section className="on-ink bg-ink text-paper">
          <div className="wrap flex flex-col gap-8 py-20 md:flex-row md:items-center md:justify-between md:py-28">
            <h2 className="display-lg max-w-2xl">Help build the next batch of kits.</h2>
            <DonateButton className="self-start md:self-auto" />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
