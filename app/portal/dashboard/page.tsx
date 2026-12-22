import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { formatHours } from '@/lib/hours'
import { Empty, HoursPill, Panel, ProjectPill, table } from '@/components/portal/ui'

/** Joined project columns, which the untyped client can't infer. */
type JoinedProject = { title?: string; status?: string } | null

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const [profileResult, hoursResult, contributionsResult] = await Promise.all([
    supabase.from('profiles').select('*').eq('id', user.id).single(),
    supabase.from('volunteer_hours')
      .select('*, projects(title)')
      .eq('member_id', user.id)
      .order('date', { ascending: false }),
    supabase.from('project_contributions')
      .select('*, projects(title, status)')
      .eq('member_id', user.id),
  ])

  const profile = profileResult.data
  const hours = hoursResult.data ?? []
  const contributions = contributionsResult.data ?? []

  const totalHours = hours.reduce((sum, h) => sum + Number(h.hours), 0)
  const verifiedHours = hours.filter(h => h.verified).reduce((sum, h) => sum + Number(h.hours), 0)
  const recentHours = hours.slice(0, 5)

  const pendingHours = totalHours - verifiedHours
  const firstName = profile?.full_name?.split(' ')[0]
  const verifiedShare = totalHours > 0 ? (verifiedHours / totalHours) * 100 : 0

  return (
    <div className="space-y-8 md:space-y-10">
      <div className="on-ink relative overflow-hidden rounded-2xl bg-ink p-6 text-paper md:p-10">
        <div className="grid-ink absolute inset-0" aria-hidden="true" />
        <div className="relative">
          <div className="flex flex-wrap items-start justify-between gap-6">
            <h1 className="display-lg">Welcome back{firstName ? `, ${firstName}` : ''}</h1>
            <Link href="/portal/hours" className="btn btn-orange max-sm:w-full">Log hours</Link>
          </div>

          <div className="mt-10 grid gap-10 md:mt-14 lg:grid-cols-[auto_1fr] lg:items-end lg:gap-16">
            <p>
              <span className="block font-mono text-[clamp(4.5rem,13vw,8.5rem)] leading-[0.8] tracking-[-0.08em] tabular-nums">
                {formatHours(totalHours)}
              </span>
              <span className="mt-5 block text-fog">Total hours</span>
            </p>
            <div>
              {totalHours > 0 && (
                <div className="mb-5 flex h-3 gap-1" aria-hidden="true">
                  <span className="rounded-sm bg-sky" style={{ width: `${verifiedShare}%` }} />
                  <span className="flex-1 rounded-sm bg-balsa" />
                </div>
              )}
              <dl className="grid grid-cols-3 gap-4">
                {[
                  { label: 'Verified hours', value: formatHours(verifiedHours), tone: 'text-sky' },
                  { label: 'Pending hours', value: formatHours(pendingHours), tone: 'text-balsa' },
                  { label: 'Projects', value: contributions.length, tone: '' },
                ].map((stat) => (
                  <div key={stat.label} className="flex flex-col-reverse justify-end gap-1">
                    <dt className="text-[0.9375rem] leading-snug text-fog">{stat.label}</dt>
                    <dd className={`font-mono text-2xl tracking-[-0.05em] tabular-nums md:text-3xl ${stat.tone}`}>{stat.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-[1.6fr_1fr]">
        <Panel
          title="Recent hours"
          action={
            recentHours.length > 0 && (
              <Link href="/portal/hours" className="tlink inline-flex min-h-11 items-center">View all</Link>
            )
          }
        >
          {recentHours.length === 0 ? (
            <Empty title="No hours logged yet.">
              <p>Clock in at your next meeting or build session and it will show up here.</p>
              <Link href="/portal/hours" className="btn btn-sm btn-ink mt-5">Log your first hours</Link>
            </Empty>
          ) : (
            <table className={table.table}>
              <thead className={table.head}>
                <tr>
                  <th className={table.th}>Date</th>
                  <th className={table.th}>Entry</th>
                  <th className={table.th}>Hours</th>
                  <th className={table.th}>Status</th>
                </tr>
              </thead>
              <tbody className={table.body}>
                {recentHours.map((entry) => (
                  <tr key={entry.id} className={table.row}>
                    <td className={`${table.td} whitespace-nowrap font-mono text-sm text-ink-soft md:pt-[1.125rem]`}>{entry.date}</td>
                    <td className={`${table.td} max-md:order-first max-md:basis-full`}>
                      <p className="font-semibold leading-snug">{(entry.projects as JoinedProject)?.title ?? 'General'}</p>
                      {entry.description && <p className="text-[0.9375rem] text-ink-soft [overflow-wrap:anywhere]">{entry.description}</p>}
                    </td>
                    <td className={`${table.td} whitespace-nowrap font-mono font-semibold max-md:ml-auto`}>
                      {entry.hours}<span className="font-normal text-ink-soft"> hrs</span>
                    </td>
                    <td className={table.td}><HoursPill verified={entry.verified} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </Panel>

        <Panel title="My projects">
          {contributions.length === 0 ? (
            <Empty title="Not assigned to any projects yet.">An officer or admin adds you to a project team.</Empty>
          ) : (
            <ul>
              {contributions.map((c) => {
                const project = c.projects as JoinedProject
                return (
                  <li key={c.id} className="flex items-start justify-between gap-4 border-b border-line py-4 first:pt-0 last:border-0 last:pb-0">
                    <div className="min-w-0">
                      <p className="font-semibold leading-snug">{project?.title}</p>
                      <p className="text-[0.9375rem] text-ink-soft">
                        {c.role}{c.description ? `: ${c.description}` : ''}
                      </p>
                    </div>
                    <ProjectPill status={project?.status} />
                  </li>
                )
              })}
            </ul>
          )}
        </Panel>
      </div>
    </div>
  )
}
