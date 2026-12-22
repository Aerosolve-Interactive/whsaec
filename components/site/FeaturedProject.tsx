import Link from 'next/link'
import Line, { Words } from '@/components/motion/Line'
import Reveal from '@/components/motion/Reveal'
import { getPublicProjects, isGlider, projectStatus } from '@/lib/projects'
import KitDiagram from './KitDiagram'

const gliderSteps = [
  { title: 'We make the kit.', body: 'Members design the glider and build the parts by hand.' },
  { title: 'A kid puts it together.', body: 'They assemble it, center the fin, and decorate it however they like.' },
  { title: 'Then they throw it.', body: 'They watch where it goes, adjust it, and throw it again.' },
]

/**
 * The newest active project from /admin/projects. Gliders also get the three
 * steps. Anything else gets its own title and description. Other projects that
 * are running or coming up are listed underneath.
 */
export async function FeaturedProject() {
  const projects = await getPublicProjects()
  const current = projects.find((p) => p.status === 'active') ?? projects[0]
  const others = projects.filter((p) => p !== current && p.status !== 'completed')
  const glider = isGlider(current)

  return (
    <div className="wrap section">
      <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-8">
        <div>
          <Reveal as="h2" kind="lines" id="project" className="shout-xl"><Words>{current.title}</Words></Reveal>
          <p className="lede mt-6 max-w-2xl">
            {glider ? 'Our first project. We build gliders, and kids in our community keep them.' : current.description}
          </p>
        </div>
        <Link href="/contact#partner" className="btn btn-ink">
          {glider ? 'Request glider kits' : 'Partner with us'}
        </Link>
      </div>

      {glider && (
        <div className="kit-story mt-14 grid gap-x-16 gap-y-10 lg:mt-20 lg:grid-cols-[1.1fr_1fr]">
          <div className="kit-figure lg:order-2">
            <KitDiagram className="mx-auto w-full max-w-xl lg:sticky lg:top-[max(6rem,calc(50vh-14rem))]" />
          </div>
          <div className="rail-scroll relative">
            <span className="rail" aria-hidden="true" />
            <ol>
              {gliderSteps.map((step, i) => (
                <li key={step.title} className="py-9 pl-7 md:pl-12 lg:py-20">
                  <Reveal kind="lines" className="shout-md text-sky" aria-hidden="true"><Line>{i + 1}</Line></Reveal>
                  <h3 className="step-title shout-lg mt-3">{step.title}</h3>
                  <p className="mt-5 max-w-md text-lg leading-normal">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      )}

      {others.length > 0 && (
        <ul className="mt-14">
          {others.map((p) => (
            <li key={p.id} className="border-t border-line last:border-b">
              <Link href="/projects" className="group flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 py-5">
                <span className="title-lg group-hover:underline">{p.title}</span>
                <span className="text-ink-soft">{projectStatus(p.status)}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export function FeaturedProjectSkeleton() {
  return (
    <div className="wrap section" role="status" aria-label="Loading our current project">
      <div className="skeleton h-28 max-w-3xl rounded bg-paper-lo md:h-40" />
      <div className="skeleton mt-10 h-[70vh] rounded bg-paper-lo" />
    </div>
  )
}
