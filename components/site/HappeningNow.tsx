import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import NextBuildSketch from '@/components/drawings/NextBuildSketch'
import KitDrawing from '@/components/drawings/KitDrawing'
import { RocketSheet, TrussSheet, PropPlaneSheet, KitBoxSheet } from '@/components/drawings/BuildDrawings'
import { currentUnit } from '@/lib/curriculum'
import { getPublicProjects, type PublicProject } from '@/lib/projects'

/** Picks a drawing from the project's title. Anything new gets the kit box. */
function ProjectDrawing({ project }: { project: PublicProject }) {
  const t = project.title.toLowerCase()
  if (t.includes('glider')) return <KitDrawing className="h-full w-full" numbers={false} />
  if (t.includes('rocket')) return <RocketSheet />
  if (t.includes('plane') || t.includes('aircraft')) return <PropPlaneSheet />
  if (t.includes('bridge') || t.includes('structure')) return <TrussSheet />
  return <KitBoxSheet />
}

function Names({ projects }: { projects: PublicProject[] }) {
  return (
    <ul className="mt-3 space-y-3">
      {projects.map((p) => (
        <li key={p.id}>
          <p className="display-sm">{p.title}</p>
          {p.description && <p className="mt-1 text-ink-soft">{p.description}</p>}
        </li>
      ))}
    </ul>
  )
}

/**
 * The part of the homepage that changes by itself: projects come from
 * /admin/projects and the season comes from the calendar.
 */
export async function HappeningNow() {
  const projects = await getPublicProjects()
  const { stage, unit } = currentUnit()
  const of = (status: string) => projects.filter((p) => p.status === status)
  const [current, ...alsoActive] = of('active')
  const upcoming = of('upcoming')
  const completed = of('completed')

  return (
    <div className="mt-12 grid gap-4 lg:grid-cols-[1.45fr_1fr] lg:grid-rows-[auto_1fr]">
      {current && (
        <article className="flex flex-col overflow-hidden rounded-[1.25rem] border border-line bg-paper-hi lg:row-span-2">
          <div className="grid-paper aspect-[16/10] bg-balsa-lo p-4 md:p-8">
            <ProjectDrawing project={current} />
          </div>
          <div className="flex flex-1 flex-col p-7 md:p-10">
            <p className="font-medium text-ink-soft">Current project</p>
            <h3 className="display-lg mt-2">{current.title}</h3>
            {current.description && <p className="lede mt-4 max-w-xl text-ink-soft">{current.description}</p>}
            {current.partner && <p className="mt-3 font-medium">With {current.partner}</p>}
            <Link href="/projects" className="tlink mt-6 inline-flex min-h-11 items-center gap-2 self-start">
              See the full project
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </article>
      )}

      <article className="on-ink relative overflow-hidden rounded-[1.25rem] bg-ink p-7 text-paper md:p-9">
        <div className="grid-ink absolute inset-0" aria-hidden="true" />
        <div className="relative">
          <p className="text-balsa">On the {stage.season.toLowerCase()} plan</p>
          <h3 className="display-md mt-2">{unit.name.replace(/^Unit \d+: ./, (m) => m.slice(-1).toUpperCase())}</h3>
          <ul className="mt-5 space-y-2 text-fog">
            {unit.topics.map((t) => (
              <li key={t} className="border-l-2 border-sky pl-3">{t}</li>
            ))}
          </ul>
        </div>
      </article>

      <article className="flex flex-col justify-between gap-8 rounded-[1.25rem] border-2 border-dashed border-ink/35 p-7 md:p-9">
        {upcoming.length || alsoActive.length ? (
          <>
            {alsoActive.length > 0 && (
              <div>
                <h3 className="font-medium text-ink-soft">Also in progress</h3>
                <Names projects={alsoActive} />
              </div>
            )}
            {upcoming.length > 0 && (
              <div>
                <h3 className="font-medium text-ink-soft">Coming up</h3>
                <Names projects={upcoming} />
              </div>
            )}
          </>
        ) : (
          <div>
            <h3 className="display-md">What should we build next?</h3>
            <p className="mt-3 text-ink-soft">
              Know a school or nonprofit with a need students could build for? Tell us about it.
            </p>
            <NextBuildSketch className="mt-8 w-full max-w-72 text-ink/50" />
          </div>
        )}
        <Link href="/contact#partner" className="btn btn-ink self-start">
          Suggest a project
          <ArrowRight className="arrow" size={18} aria-hidden="true" />
        </Link>
      </article>

      {completed.length > 0 && (
        <div className="border-t-2 border-ink pt-6 lg:col-span-2">
          <h3 className="font-medium text-ink-soft">Finished projects</h3>
          <Names projects={completed} />
        </div>
      )}
    </div>
  )
}

export function HappeningNowSkeleton() {
  return (
    <div className="mt-12 grid gap-4 lg:grid-cols-[1.45fr_1fr] lg:grid-rows-2" aria-label="Loading current projects">
      <div className="skeleton min-h-[36rem] rounded-[1.25rem] bg-paper-lo lg:row-span-2 lg:min-h-[46rem]" />
      <div className="skeleton min-h-72 rounded-[1.25rem] bg-paper-lo" />
      <div className="skeleton min-h-60 rounded-[1.25rem] bg-paper-lo" />
    </div>
  )
}
