import Link from 'next/link'
import { getPublicProjects, isGlider, projectStatus } from '@/lib/projects'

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
          <h2 id="project" className="shout-xl">{current.title}</h2>
          <p className="lede mt-6 max-w-2xl">
            {glider ? 'Our first project. We build gliders, and kids in our community keep them.' : current.description}
          </p>
        </div>
        <Link href="/contact#partner" className="btn btn-ink">
          {glider ? 'Request glider kits' : 'Partner with us'}
        </Link>
      </div>

      {glider && (
        <ol className="mt-14 md:mt-24">
          {gliderSteps.map((step) => (
            <li key={step.title} className="grid gap-x-12 gap-y-3 border-t-[3px] border-ink py-7 md:grid-cols-[2.2fr_1fr] md:items-end md:py-10">
              <h3 className="shout-lg">{step.title}</h3>
              <p className="text-lg leading-normal">{step.body}</p>
            </li>
          ))}
        </ol>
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
