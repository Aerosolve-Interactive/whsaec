import type { Metadata } from 'next'
import Link from 'next/link'
import SiteNav from '@/components/site/SiteNav'
import SiteFooter from '@/components/site/SiteFooter'
import Photo from '@/components/site/Photo'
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
        <section className="wrap pb-14 pt-10 md:pb-20 md:pt-16">
          <h1 className="shout-xl">Projects</h1>

          {/* Every project from /admin/projects, newest first */}
          <table className="mt-10 w-full text-left max-md:block md:mt-16">
            <thead className="max-md:sr-only">
              <tr className="text-ink-soft">
                <th className="w-[36%] pb-3 pr-6 font-normal">Project</th>
                <th className="pb-3 pr-6 font-normal">What it is</th>
                <th className="w-32 pb-3 font-normal">Status</th>
              </tr>
            </thead>
            <tbody className="max-md:block">
              {projects.map((p) => (
                <tr key={p.id} className="border-t border-line last:border-b max-md:block max-md:py-5 md:align-baseline">
                  <td className="title-lg max-md:block md:py-6 md:pr-6">{p.title}</td>
                  <td className="text-lg leading-normal max-md:mt-1 max-md:block md:py-6 md:pr-6">
                    {p.description}
                    {p.partner && <span className="block text-ink-soft">With {p.partner}</span>}
                  </td>
                  <td className="whitespace-nowrap text-lg font-semibold max-md:mt-2 max-md:block md:py-6">{projectStatus(p.status)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-6 max-w-4xl text-lg leading-normal">
            {projects.some((p) => p.status === 'upcoming') ? '' : 'We have not settled on the next one. '}
            If your group needs something built,{' '}
            <Link href="/contact#partner" className="tlink">tell us about it</Link>.
          </p>
        </section>

        {glider && (
          <article className="wrap pb-[clamp(5rem,10vw,9.5rem)] pt-10 md:pt-16">
            <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
              <Photo name="kit" className="aspect-[4/5]" sizes="(min-width: 64rem) 46vw, 100vw" />
              <div className="flex flex-col justify-end">
                <h2 className="shout-xl lg:text-[clamp(4rem,8vw,7.5rem)]">The glider kit</h2>
                <p className="lede mt-6 max-w-xl">
                  This is the first thing we built as a club. We design the glider and make the parts.
                  Whoever gets the kit finishes it and flies it.
                </p>
                <dl className="mt-10">
                  {gliderFacts.map((f) => (
                    <div key={f.label} className="grid grid-cols-[6.5rem_1fr] border-t border-line py-4 text-lg leading-normal last:border-b">
                      <dt className="text-ink-soft">{f.label}</dt>
                      <dd>{f.value}</dd>
                    </div>
                  ))}
                </dl>
                <Link href="/contact#partner" className="btn btn-ink mt-9 self-start">Request glider kits</Link>
              </div>
            </div>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 md:mt-16 md:gap-8">
              <Photo name="assembly" className="aspect-[4/5]" sizes="(min-width: 40rem) 48vw, 100vw" />
              <Photo name="flight" className="aspect-[4/5]" sizes="(min-width: 40rem) 48vw, 100vw" />
            </div>
          </article>
        )}
      </main>
      <SiteFooter />
    </>
  )
}
