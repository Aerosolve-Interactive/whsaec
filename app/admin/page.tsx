import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { formatDate } from '@/lib/dates'
import { formatHours } from '@/lib/hours'
import { Avatar, Empty, PageHead, Panel, Readouts, RolePill, Summary } from '@/components/portal/ui'

export default async function AdminPage() {
  const supabase = await createClient()

  const [membersRes, hoursRes, projectsRes] = await Promise.all([
    supabase.from('profiles').select('*'),
    supabase
      .from('volunteer_hours')
      .select('*, profiles!volunteer_hours_member_id_fkey(full_name)')
      .order('created_at', { ascending: false }),
    supabase.from('projects').select('*'),
  ])

  const members = membersRes.data ?? []
  const hours = hoursRes.data ?? []
  const projects = projectsRes.data ?? []

  const totalHours = hours.reduce((sum, h) => sum + Number(h.hours), 0)
  const pendingHours = hours.filter(h => !h.verified)

  return (
    <div className="space-y-6">
      <PageHead
        title="Admin overview"
        action={<Link href="/admin/hours" className="btn btn-sm btn-ink max-sm:w-full">Review hours</Link>}
      >
        Manage members, hours, and projects.
      </PageHead>

      <Summary
        tone="admin"
        value={pendingHours.length}
        label={pendingHours.length === 1 ? 'Entry to verify' : 'Entries to verify'}
      >
        <Readouts
          items={[
            { label: 'Total members', value: members.length },
            { label: 'Total hours logged', value: formatHours(totalHours) },
            { label: 'Active projects', value: projects.filter(p => p.status === 'active').length },
          ]}
        />
      </Summary>

      <div className="grid items-start gap-6 lg:grid-cols-[1.5fr_1fr]">
        <Panel
          title="Waiting for verification"
          action={<Link href="/admin/hours" className="tlink inline-flex min-h-11 items-center">See all</Link>}
        >
          {pendingHours.length === 0 ? (
            <Empty title="No pending hours.">Everything logged so far has been verified.</Empty>
          ) : (
            <ul>
              {pendingHours.slice(0, 8).map((entry) => (
                <li key={entry.id} className="flex items-start justify-between gap-4 border-b border-line py-4 first:pt-0 last:border-0 last:pb-0">
                  <div className="min-w-0">
                    <p className="font-semibold leading-snug">{(entry.profiles as { full_name: string } | null)?.full_name}</p>
                    <p className="text-[0.9375rem] text-ink-soft [overflow-wrap:anywhere]">{entry.description}</p>
                    <p className="mt-0.5 tabular-nums text-sm text-ink-soft">{formatDate(entry.date)}</p>
                  </div>
                  <span className="whitespace-nowrap tabular-nums font-semibold">
                    {entry.hours}<span className="font-normal text-ink-soft"> hrs</span>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </Panel>

        <Panel
          title="Members"
          action={<Link href="/admin/members" className="tlink inline-flex min-h-11 items-center">All members</Link>}
        >
          <ul>
            {members.slice(0, 8).map((member) => (
              <li key={member.id} className="flex items-center justify-between gap-3 border-b border-line py-3 first:pt-0 last:border-0 last:pb-0">
                <div className="flex min-w-0 items-center gap-3">
                  <Avatar name={member.full_name} />
                  <div className="min-w-0">
                    <p className="truncate font-semibold leading-snug">{member.full_name}</p>
                    <p className="truncate text-sm text-ink-soft">{member.email}</p>
                  </div>
                </div>
                <RolePill role={member.role} />
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </div>
  )
}
