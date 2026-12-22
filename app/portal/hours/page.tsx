'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import {
  SESSION_TYPES,
  SESSION_LABELS,
  isSessionTypeValue,
  computeSessionHours,
  formatElapsed,
  formatClockTime,
  formatHours,
} from '@/lib/hours'
import { Empty, GrantedPill, HoursPill, LiveDot, LoadingRows, Notice, PageHead, Panel, Readouts, table } from '@/components/portal/ui'

interface HourEntry {
  id: string
  date: string
  hours: number
  description: string
  notes: string
  verified: boolean
  entry_type: string | null
  clock_in_time: string | null
  clock_out_time: string | null
  projects: { title: string } | null
}

interface Project {
  id: string
  title: string
}

interface ActiveSession {
  id: string
  project_id: string | null
  session_type: string | null
  clock_in_time: string
}

export default function HoursPage() {
  const supabase = createClient()
  const [hours, setHours] = useState<HourEntry[]>([])
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [formError, setFormError] = useState('')

  const [activeSession, setActiveSession] = useState<ActiveSession | null>(null)
  const [clockInType, setClockInType] = useState('')
  const [description, setDescription] = useState('')
  const [notes, setNotes] = useState('')
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return

      const [hoursRes, projectsRes, sessionRes] = await Promise.all([
        supabase
          .from('volunteer_hours')
          .select('*, projects(title)')
          .eq('member_id', user.id)
          .order('date', { ascending: false }),
        supabase.from('projects').select('id, title'),
        supabase
          .from('active_clock_sessions')
          .select('*')
          .eq('member_id', user.id)
          .maybeSingle(),
      ])

      setHours(hoursRes.data ?? [])
      setProjects(projectsRes.data ?? [])
      setActiveSession(sessionRes.data ?? null)
      setLoading(false)
    }
    load()
  }, [])

  // Keep the elapsed-time display ticking while clocked in.
  useEffect(() => {
    if (!activeSession) return
    const interval = setInterval(() => setNow(new Date()), 30000)
    return () => clearInterval(interval)
  }, [activeSession])

  async function handleClockIn(e: React.FormEvent) {
    e.preventDefault()
    setFormError('')
    setSuccess(false)
    if (!clockInType) {
      setFormError('Select a session type before clocking in.')
      return
    }
    setSubmitting(true)

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    const isType = isSessionTypeValue(clockInType)
    const { data, error } = await supabase
      .from('active_clock_sessions')
      .insert({
        member_id: user.id,
        project_id: isType ? null : clockInType,
        session_type: isType ? clockInType : null,
      })
      .select()
      .single()

    if (error) {
      setFormError(error.message)
    } else {
      setActiveSession(data)
      setNow(new Date())
    }
    setSubmitting(false)
  }

  async function handleClockOut(e: React.FormEvent) {
    e.preventDefault()
    if (!activeSession) return
    setFormError('')
    setSuccess(false)
    if (!description.trim()) {
      setFormError('Add a quick description of what you did before clocking out.')
      return
    }
    setSubmitting(true)

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    const clockOutTime = new Date()
    const hoursComputed = computeSessionHours(activeSession.clock_in_time, clockOutTime)
    const sessionLabel = activeSession.session_type ? SESSION_LABELS[activeSession.session_type] : null

    const { error: insertError } = await supabase.from('volunteer_hours').insert({
      member_id: user.id,
      project_id: activeSession.project_id,
      date: activeSession.clock_in_time.slice(0, 10),
      hours: hoursComputed,
      description: sessionLabel ? `${sessionLabel} - ${description}` : description,
      notes,
      clock_in_time: activeSession.clock_in_time,
      clock_out_time: clockOutTime.toISOString(),
    })

    if (insertError) {
      setFormError(insertError.message)
      setSubmitting(false)
      return
    }

    await supabase.from('active_clock_sessions').delete().eq('id', activeSession.id)

    setActiveSession(null)
    setClockInType('')
    setDescription('')
    setNotes('')
    setSuccess(true)

    const { data: refreshed } = await supabase
      .from('volunteer_hours')
      .select('*, projects(title)')
      .eq('member_id', user.id)
      .order('date', { ascending: false })
    setHours(refreshed ?? [])
    setSubmitting(false)
  }

  const totalHours = hours.reduce((sum, h) => sum + Number(h.hours), 0)
  const verifiedHours = hours.filter(h => h.verified).reduce((sum, h) => sum + Number(h.hours), 0)

  const activeSessionLabel = activeSession
    ? (activeSession.session_type
        ? SESSION_LABELS[activeSession.session_type]
        : projects.find(p => p.id === activeSession.project_id)?.title ?? 'Session')
    : null

  return (
    <div className="space-y-8 md:space-y-10">
      <PageHead title="My hours">
        Clock in when you start and clock out when you finish. An officer or admin verifies each entry.
      </PageHead>

      {/* Nothing is shown as 0 until the entries have actually loaded. */}
      <Readouts
        items={[
          { label: 'Total hours', value: loading ? '..' : formatHours(totalHours) },
          { label: 'Verified hours', value: loading ? '..' : formatHours(verifiedHours) },
          { label: 'Pending verification', value: loading ? '..' : formatHours(totalHours - verifiedHours) },
        ]}
      />

      {loading ? (
        <Panel><LoadingRows rows={2} /></Panel>
      ) : !activeSession ? (
        <Panel title="Clock in">
          <form onSubmit={handleClockIn} className="space-y-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
              <div className="flex-1">
                <label htmlFor="session-type" className="field-label">Session type</label>
                <select
                  id="session-type"
                  value={clockInType}
                  onChange={(e) => setClockInType(e.target.value)}
                  aria-invalid={formError ? true : undefined}
                  className="field"
                >
                  <option value="">Select a session type</option>
                  <optgroup label="Sessions">
                    {SESSION_TYPES.map((s) => (
                      <option key={s.value} value={s.value}>{s.label}</option>
                    ))}
                  </optgroup>
                  {projects.length > 0 && (
                    <optgroup label="Projects">
                      {projects.map((p) => (
                        <option key={p.id} value={p.id}>{p.title}</option>
                      ))}
                    </optgroup>
                  )}
                </select>
              </div>
              <button type="submit" disabled={submitting} className="btn btn-orange sm:min-w-36">
                {submitting ? 'Clocking in...' : 'Clock in'}
              </button>
            </div>

            {formError && <Notice kind="error">{formError}</Notice>}
            {success && <Notice kind="success">Hours logged successfully. They are pending until someone verifies them.</Notice>}
          </form>
        </Panel>
      ) : (
        <section className="grid overflow-hidden rounded-2xl border border-line bg-paper-hi lg:grid-cols-[1fr_1.4fr]">
          <div className="on-ink relative bg-ink p-6 text-paper md:p-8">
            <div className="grid-ink absolute inset-0" aria-hidden="true" />
            <div className="relative">
              <h2 className="flex items-center gap-2.5 font-semibold"><LiveDot />Clocked in</h2>
              <p className="mt-6 font-mono text-[clamp(3.25rem,9vw,4.75rem)] leading-none tracking-[-0.08em] tabular-nums">
                {formatElapsed(activeSession.clock_in_time, now)}
              </p>
              <p className="mt-5 text-fog">
                {activeSessionLabel}, since {formatClockTime(activeSession.clock_in_time)}
              </p>
            </div>
          </div>
          <form onSubmit={handleClockOut} className="space-y-5 p-6 md:p-8">
            <div>
              <label htmlFor="description" className="field-label">What did you do?</label>
              <input
                id="description"
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                className="field"
                placeholder="Brief description of your work"
              />
            </div>

            <div>
              <label htmlFor="notes" className="field-label">Notes <span className="font-normal text-ink-soft">(optional)</span></label>
              <textarea
                id="notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={2}
                className="field"
                placeholder="Any additional notes"
              />
            </div>

            {formError && <Notice kind="error">{formError}</Notice>}

            <button type="submit" disabled={submitting} className="btn btn-orange max-sm:w-full">
              {submitting ? 'Clocking out...' : 'Clock out'}
            </button>
          </form>
        </section>
      )}

      <Panel title="All entries">
        {loading ? (
          <LoadingRows />
        ) : hours.length === 0 ? (
          <Empty title="No hours logged yet.">Clock in above to start your first entry.</Empty>
        ) : (
          <table className={table.table}>
            <thead className={table.head}>
              <tr>
                <th className={table.th}>Date</th>
                <th className={table.th}>What you did</th>
                <th className={table.th}>Time</th>
                <th className={table.th}>Hours</th>
                <th className={table.th}>Status</th>
              </tr>
            </thead>
            <tbody className={table.body}>
              {hours.map((entry) => (
                <tr key={entry.id} className={table.row}>
                  <td className={`${table.td} whitespace-nowrap font-mono text-sm text-ink-soft md:pt-[1.125rem]`}>{entry.date}</td>
                  <td className={`${table.td} max-md:order-first max-md:basis-full`}>
                    <p className="font-semibold leading-snug [overflow-wrap:anywhere]">{entry.description}</p>
                    <p className="text-[0.9375rem] text-ink-soft [overflow-wrap:anywhere]">
                      {entry.projects?.title ?? 'General'}
                      {entry.notes ? `. ${entry.notes}` : ''}
                    </p>
                  </td>
                  <td className={`${table.td} whitespace-nowrap text-[0.9375rem] text-ink-soft`}>
                    {entry.clock_in_time && entry.clock_out_time
                      ? `${formatClockTime(entry.clock_in_time)} to ${formatClockTime(entry.clock_out_time)}`
                      : ''}
                  </td>
                  <td className={`${table.td} whitespace-nowrap font-mono font-semibold max-md:ml-auto`}>
                    {entry.hours}<span className="font-normal text-ink-soft"> hrs</span>
                  </td>
                  <td className={table.td}>
                    <span className="flex flex-wrap gap-1.5">
                      <HoursPill verified={entry.verified} />
                      {entry.entry_type === 'admin_grant' && <GrantedPill />}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Panel>
    </div>
  )
}
