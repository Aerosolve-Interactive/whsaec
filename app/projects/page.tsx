import type { Metadata } from 'next'
import Link from 'next/link'
import { Words } from '@/components/motion/Line'
import Reveal from '@/components/motion/Reveal'
import { LiveDot } from '@/components/portal/ui'
import KitDiagram from '@/components/site/KitDiagram'
import SiteNav from '@/components/site/SiteNav'
import Cover from '@/components/site/Cover'
import SiteFooter from '@/components/site/SiteFooter'
import { pageMeta } from '@/lib/meta'
import { getPublicProjects, isGlider, projectStatus } from '@/lib/projects'

export const metadata: Metadata = pageMeta({
  title: 'Projects',
  path: '/projects',
  description:
    'What AeroServe students in Frisco, TX are building, starting with glider kits that kids assemble, decorate, and fly themselves.',
})

const gliderFacts = [
  { label: 'Made by', value: 'AeroServe members, by hand' },
  { label: 'Made for', value: 'Preteens, teens, and community partners' },
  { label: 'Kids do', value: 'Assembly, centering the fin, decorating, test flights' },
  { label: 'Teaches', value: 'Basic aerodynamics and hands-on building' },
]

export default async function ProjectsPage() {
  const projects = await getPublicProjects()
  const glider = projects.find(isGlider)
  return (
    <>
      <SiteNav />
      <main id="main">
        <Cover title="Projects" />
        <section className="wrap pb-16 pt-10 md:pb-24 md:pt-14">

          {/* Every project from /admin/projects, newest first */}
          <div className={glider ? 'kit-table lg:grid lg:grid-cols-[1fr_26rem] lg:items-center lg:gap-16' : undefined}>
            <table className="w-full text-left max-md:block">
              <thead className="max-md:sr-only">
                <tr className="text-ink-soft">
                  <th className="w-[36%] pb-3 pr-6 font-normal">Project</th>
                  <th className="pb-3 pr-6 font-normal">What it is</th>
                  <th className="w-32 pb-3 font-normal">Status</th>
                </tr>
              </thead>
              <tbody className="max-md:block">
                {projects.map((p, i) => (
                  <Reveal as="tr" kind="row" i={i} key={p.id} data-kit={p === glider || undefined} className="border-t border-line last:border-b max-md:block max-md:py-5 md:align-baseline">
                    <td className="title-lg max-md:block md:py-6 md:pr-6">
                      {p === glider ? (
                        <a href="#glider-kit" className="underline-offset-4 hover:underline max-md:-my-2 max-md:inline-block max-md:py-2">{p.title}</a>
                      ) : (
                        p.title
                      )}
                    </td>
                    <td className="text-lg leading-normal max-md:mt-1 max-md:block md:py-6 md:pr-6">
                      {p.description}
                      {p.partner && <span className="block text-ink-soft">With {p.partner}</span>}
                    </td>
                    <td className="whitespace-nowrap text-lg font-semibold max-md:mt-2 max-md:block md:py-6">
                      {p.status === 'active' && <LiveDot className="mr-2 bg-sky" />}
                      {projectStatus(p.status)}
                    </td>
                  </Reveal>
                ))}
              </tbody>
            </table>
            {glider && <KitDiagram className="kit-loose hidden w-full lg:block" />}
          </div>
          <p className="mt-6 max-w-4xl text-lg leading-normal">
            {projects.some((p) => p.status === 'upcoming') ? '' : 'We have not settled on the next one. '}
            If your group needs something built,{' '}
            <Link href="/contact#partner" className="tlink">tell us about it</Link>.
          </p>
          <p className="mt-3 max-w-4xl text-lg leading-normal">
            We also support <Link href="/rocketry" className="tlink">Octane Rocketry</Link>, a first-year team in the
            American Rocketry Challenge.
          </p>
        </section>

        {glider && (
          <article id="glider-kit" className="section scroll-mt-14 bg-paper-lo">
            <div className="wrap">
              <Reveal as="h2" kind="lines" className="shout-xl"><Words>The glider kit</Words></Reveal>
              <div className="mt-8 grid gap-12 md:mt-12 lg:grid-cols-2 lg:gap-20">
                <div>
                  <p className="lede max-w-xl">
                    This is the first thing we built as a club. We design the glider and make the parts.
                    Whoever gets the kit finishes it and flies it.
                  </p>
                  <Link href="/contact#partner" className="btn btn-ink mt-9">Request glider kits</Link>
                </div>
                <div className="kit-figure lg:hidden">
                  <KitDiagram className="mx-auto w-full max-w-xl" />
                </div>
                <dl>
                  {gliderFacts.map((f, i) => (
                    <Reveal kind="row" i={i} key={f.label} className="rule rule-thin rule-ink grid grid-cols-[6.5rem_1fr] py-4 text-lg leading-normal last:border-b last:border-b-ink">
                      <dt className="text-ink-soft">{f.label}</dt>
                      <dd className="font-medium">{f.value}</dd>
                    </Reveal>
                  ))}
                </dl>
              </div>
            </div>
          </article>
        )}
      </main>
      <SiteFooter />
    </>
  )
}
