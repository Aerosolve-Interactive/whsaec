import Link from 'next/link'
import { getPublicProjects, isGlider, projectStatus } from '@/lib/projects'
import Photo from './Photo'
import ProjectStory from './ProjectStory'

const half = '(min-width: 64rem) 50vw, 100vw'

const gliderSteps = [
  {
    title: 'We make the kit.',
    body: 'Members design the glider and build the parts by hand.',
    photo: <Photo name="kit" className="h-full w-full" sizes={half} />,
  },
  {
    title: 'A kid puts it together.',
    body: 'They assemble it, center the fin, and decorate it however they like.',
    photo: <Photo name="assembly" className="h-full w-full" sizes={half} />,
  },
  {
    title: 'Then they throw it.',
    body: 'They watch where it goes, adjust it, and throw it again.',
    photo: <Photo name="flight" className="h-full w-full" sizes={half} />,
  },
]

/**
 * The newest active project from /admin/projects. Gliders get the full photo
 * story. Anything else gets its own title and description until it has photos.
 * Other projects that are running or coming up are listed underneath.
 */
export async function FeaturedProject() {
  const projects = await getPublicProjects()
  const current = projects.find((p) => p.status === 'active') ?? projects[0]
  const others = projects.filter((p) => p !== current && p.status !== 'completed')

  return (
    <>
      <div className="wrap pb-10 pt-[clamp(5rem,10vw,9.5rem)] md:pb-14">
        <h2 id="project" className="shout-xl">{current.title}</h2>
        <p className="lede mt-6 max-w-2xl">
          {isGlider(current) ? 'Our first project. We build gliders, and kids in our community keep them.' : current.description}
        </p>
      </div>
      {isGlider(current) ? (
        <ProjectStory steps={gliderSteps} />
      ) : (
        <Photo name="build" className="aspect-[4/5] sm:aspect-[21/9]" sizes="100vw" />
      )}
      <div className="wrap border-b border-line py-10 md:py-14">
        <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <p className="lede max-w-2xl">
            We are looking for schools and nonprofits around Frisco that want{' '}
            {isGlider(current) ? 'kits' : 'to take part'}.
          </p>
          <Link href="/contact#partner" className="btn btn-ink">
            {isGlider(current) ? 'Request glider kits' : 'Partner with us'}
          </Link>
        </div>
        {others.length > 0 && (
          <ul className="mt-12">
            {others.map((p) => (
              <li key={p.id} className="border-t border-line">
                <Link href="/projects" className="group flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 py-5">
                  <span className="title-lg group-hover:underline">{p.title}</span>
                  <span className="text-ink-soft">{projectStatus(p.status)}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  )
}

export function FeaturedProjectSkeleton() {
  return (
    <div className="wrap section" role="status" aria-label="Loading our current project">
      <div className="skeleton h-28 max-w-3xl rounded bg-bone-lo md:h-40" />
      <div className="skeleton mt-10 h-[70vh] rounded bg-bone-lo" />
    </div>
  )
}
