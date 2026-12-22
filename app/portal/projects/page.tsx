import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { Empty, PageHead, ProjectPill } from '@/components/portal/ui'

interface ProjectInfo {
  title: string
  description: string | null
  status: string | null
  nonprofit_partner: string | null
  start_date: string | null
}

function ProjectFacts({ project, role }: { project: ProjectInfo | null; role?: string }) {
  const facts = [
    { label: 'Your role', value: role },
    { label: 'Partner', value: project?.nonprofit_partner },
    { label: 'Started', value: project?.start_date },
  ].filter((f) => f.value)
  if (facts.length === 0) return null
  return (
    <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-3">
      {facts.map((f) => (
        <div key={f.label}>
          <dt className="text-sm text-ink-soft">{f.label}</dt>
          <dd className="font-semibold">{f.value}</dd>
        </div>
      ))}
    </dl>
  )
}

export default async function PortalProjectsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: contributions } = await supabase
    .from('project_contributions')
    .select('*, projects(title, description, status, nonprofit_partner, start_date, impact_summary)')
    .eq('member_id', user.id)

  const { data: allProjects } = await supabase
    .from('projects')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <div className="space-y-12 md:space-y-16">
      <PageHead title="My projects">The teams you are on, and everything the club is building.</PageHead>

      {contributions && contributions.length > 0 && (
        <section>
          <h2 className="display-md">Your contributions</h2>
          <ul className="mt-6 grid gap-5">
            {contributions.map((c) => {
              const project = c.projects as ProjectInfo | null
              return (
                <li key={c.id} className="sheet p-6 md:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="display-sm">{project?.title}</h3>
                    <ProjectPill status={project?.status} />
                  </div>
                  {project?.description && <p className="mt-3 max-w-2xl text-ink-soft">{project.description}</p>}
                  <ProjectFacts project={project} role={c.role} />
                  {c.description && (
                    <div className="mt-6 rounded-[0.625rem] bg-paper-lo px-5 py-4">
                      <p className="text-sm text-ink-soft">Your contribution</p>
                      <p className="font-medium">{c.description}</p>
                    </div>
                  )}
                </li>
              )
            })}
          </ul>
        </section>
      )}

      <section>
        <h2 className="display-md">All club projects</h2>
        {allProjects && allProjects.length > 0 ? (
          <ul className="mt-6 border-t-[1.5px] border-ink">
            {allProjects.map((project) => (
              <li key={project.id} className="border-b border-line py-7">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="display-sm">{project.title}</h3>
                  <ProjectPill status={project.status} />
                </div>
                {project.description && <p className="mt-2 max-w-2xl text-ink-soft">{project.description}</p>}
                <ProjectFacts project={project} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-6"><Empty title="No projects yet." /></div>
        )}
      </section>
    </div>
  )
}
