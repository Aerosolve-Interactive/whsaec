import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { formatDate } from '@/lib/dates'
import { Empty, PageHead, Panel, ProjectPill } from '@/components/portal/ui'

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
    { label: 'Started', value: formatDate(project?.start_date) },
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
    <div className="space-y-6">
      <PageHead title="My projects">The teams you are on, and everything the club is building.</PageHead>

      {contributions && contributions.length > 0 && (
        <Panel title="Your contributions">
          <ul>
            {contributions.map((c) => {
              const project = c.projects as ProjectInfo | null
              return (
                <li key={c.id} className="border-b border-line py-6 first:pt-0 last:border-0 last:pb-0">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-lg font-semibold leading-snug">{project?.title}</h3>
                    <ProjectPill status={project?.status} />
                  </div>
                  {project?.description && <p className="mt-3 max-w-2xl text-ink-soft">{project.description}</p>}
                  <ProjectFacts project={project} role={c.role} />
                  {c.description && (
                    <div className="mt-5">
                      <p className="text-sm text-ink-soft">Your contribution</p>
                      <p className="font-medium">{c.description}</p>
                    </div>
                  )}
                </li>
              )
            })}
          </ul>
        </Panel>
      )}

      <Panel title="All club projects">
        {allProjects && allProjects.length > 0 ? (
          <ul>
            {allProjects.map((project) => (
              <li key={project.id} className="border-b border-line py-6 first:pt-0 last:border-0 last:pb-0">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-lg font-semibold leading-snug">{project.title}</h3>
                  <ProjectPill status={project.status} />
                </div>
                {project.description && <p className="mt-2 max-w-2xl text-ink-soft">{project.description}</p>}
                <ProjectFacts project={project} />
              </li>
            ))}
          </ul>
        ) : (
          <Empty title="No projects yet." />
        )}
      </Panel>
    </div>
  )
}
