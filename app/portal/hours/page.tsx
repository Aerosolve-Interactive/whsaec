'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { formatDate } from '@/lib/dates'
import {
  SESSION_TYPES,
  SESSION_LABELS,
  isSessionTypeValue,
  computeSessionHours,
  formatElapsed,
  formatClockTime,
  formatHours,
  isOverlongSession,
  toDateTimeInputValue,
  MAX_SESSION_HOURS,
} from '@/lib/hours'
import { Empty, GrantedPill, HoursPill, LiveDot, LoadingRows, Notice, PageHead, Panel, table } from '@/components/portal/ui'
import { useConfirm } from '@/components/portal/useConfirm'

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
  const [forgot, setForgot] = useState(false)
  const [finishedAt, setFinishedAt] = useState('')
  const { confirm, dialog } = useConfirm()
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

    // Normally the session ends now. A member who forgot to clock out gives
    // the time they really finished instead.
    const clockOutTime = needsFinishTime ? new Date(finishedAt) : new Date()
    if (needsFinishTime) {
      const start = new Date(activeSession.clock_in_time)
      if (Number.isNaN(clockOutTime.getTime())) return setFormError('Enter the date and time you finished.')
      if (clockOutTime <= start) return setFormError('The finish time has to be after you clocked in.')
      if (clockOutTime > new Date()) return setFormError('The finish time cannot be in the future.')
      if (isOverlongSession(activeSession.clock_in_time, clockOutTime)) {
        return setFormError(`One session cannot be longer than ${MAX_SESSION_HOURS} hours. Check the finish time.`)
      }
    }
    setSubmitting(true)

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    const hoursComputed = computeSessionHours(activeSession.clock_in_time, clockOutTime)
    const sessionLabel = activeSession.session_type ? SESSION_LABELS[activeSession.session_type] : null

    const { error: insertError } = await supabase.from('volunteer_hours').insert({
      member_id: user.id,
      project_id: activeSession.project_id,
      date: activeSession.clock_in_time.slice(0, 10),
      hours: hoursComputed,
      description: sessionLabel ? `${sessionLabel} - ${description}` : description,
      // Tells whoever verifies this that the finish time was typed in, not clocked.
      notes: needsFinishTime ? [notes.trim(), 'Finish time entered by member.'].filter(Boolean).join(' ') : notes,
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
    setForgot(false)
    setFinishedAt('')
    setSuccess(true)

    const { data: refreshed } = await supabase
      .from('volunteer_hours')
      .select('*, projects(title)')
      .eq('member_id', user.id)
      .order('date', { ascending: false })
    setHours(refreshed ?? [])
    setSubmitting(false)
  }

  async function cancelSession() {
    if (!activeSession) return
    if (!(await confirm({
      title: 'Cancel this session?',
      body: 'No hours will be logged for it. This cannot be undone.',
      action: 'Cancel session',
      dismiss: 'Keep session',
      danger: true,
    }))) return
    setFormError('')
    setSubmitting(true)
    const { error } = await supabase.from('active_clock_sessions').delete().eq('id', activeSession.id)
    if (error) {
      setFormError(error.message)
    } else {
      setActiveSession(null)
      setClockInType('')
      setDescription('')
      setNotes('')
      setForgot(false)
      setFinishedAt('')
    }
    setSubmitting(false)
  }

  const overlong = activeSession ? isOverlongSession(activeSession.clock_in_time, now) : false
  const needsFinishTime = overlong || forgot

  const totalHours = hours.reduce((sum, h) => sum + Number(h.hours), 0)
  const verifiedHours = hours.filter(h => h.verified).reduce((sum, h) => sum + Number(h.hours), 0)

  const activeSessionLabel = activeSession
    ? (activeSession.session_type
        ? SESSION_LABELS[activeSession.session_type]
        : projects.find(p => p.id === activeSession.project_id)?.title ?? 'Session')
    : null

  return (
    <div className="space-y-6">
      {dialog}
      <PageHead title="My hours">
        Clock in when you start and clock out when you finish. An officer or admin verifies each entry.
      </PageHead>

      <div className={`grid gap-6 lg:grid-cols-[1.8fr_1fr] ${activeSession ? 'items-start' : ''}`}>
        {loading ? (
          <div role="status" aria-label="Loading" className="skeleton min-h-60 rounded bg-sky-field/25 md:min-h-56" />
        ) : !activeSession ? (
          <section className="on-sky rounded bg-sky-field p-6 md:p-8">
            <h2 className="title-lg">Starting a session?</h2>
            <p className="mb-6 mt-1.5">Pick what you are here for, then clock in.</p>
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
                <button type="submit" disabled={submitting} aria-busy={submitting} className="btn btn-sm btn-ink min-h-[2.875rem]! sm:min-w-36">
                  {submitting ? 'Clocking in...' : 'Clock in'}
                </button>
              </div>

              {formError && <Notice kind="error">{formError}</Notice>}
              {success && <Notice kind="success">Hours logged successfully. They are pending until someone verifies them.</Notice>}
            </form>
          </section>
        ) : (
          <section className="on-sky grid gap-8 rounded bg-sky-field p-6 md:grid-cols-[1fr_1.35fr] md:p-8">
            <div>
              <h2 className="title-md flex items-center gap-2.5"><LiveDot className="bg-ink" />Clocked in</h2>
              <p className="mt-5 whitespace-nowrap font-display text-[clamp(3.25rem,6vw,4.25rem)] font-semibold leading-none tracking-[-0.05em] tabular-nums">
                {formatElapsed(activeSession.clock_in_time, now)}
              </p>
              <p className="mt-4 font-medium">
                {activeSessionLabel}, since {formatClockTime(activeSession.clock_in_time)}
                {overlong && ` on ${formatDate(toDateTimeInputValue(new Date(activeSession.clock_in_time)))}`}
              </p>
            </div>
            <form onSubmit={handleClockOut} className="space-y-5">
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
                <label htmlFor="notes" className="field-label">Notes <span className="font-normal text-ink">(optional)</span></label>
                <textarea
                  id="notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={2}
                  className="field"
                  placeholder="Any additional notes"
                />
              </div>

              {overlong ? (
                <p className="font-medium">
                  It looks like you forgot to clock out. Enter when you finished, or cancel the session.
                </p>
              ) : (
                <label className="flex min-h-11 w-fit cursor-pointer items-center gap-3 font-medium">
                  <input
                    type="checkbox"
                    checked={forgot}
                    onChange={(e) => setForgot(e.target.checked)}
                    className="h-5 w-5 accent-ink"
                  />
                  I finished earlier and forgot to clock out
                </label>
              )}

              {needsFinishTime && (
                <div>
                  <label htmlFor="finished-at" className="field-label">When did you finish?</label>
                  <input
                    id="finished-at"
                    type="datetime-local"
                    value={finishedAt}
                    onChange={(e) => setFinishedAt(e.target.value)}
                    min={toDateTimeInputValue(new Date(activeSession.clock_in_time))}
                    max={toDateTimeInputValue(now)}
                    required
                    className="field"
                  />
                </div>
              )}

              {formError && <Notice kind="error">{formError}</Notice>}

              <div className="flex flex-wrap gap-3">
                <button type="submit" disabled={submitting} aria-busy={submitting} className="btn btn-ink max-sm:w-full">
                  {submitting ? 'Clocking out...' : 'Clock out'}
                </button>
                <button type="button" onClick={cancelSession} disabled={submitting} className="btn btn-line max-sm:w-full">
                  Cancel session
                </button>
              </div>
            </form>
          </section>
        )}

        {/* Nothing is shown as 0 until the entries have actually loaded. */}
        <Panel>
          <dl className="flex h-full flex-col justify-between">
            {[
              { label: 'Total hours', value: totalHours },
              { label: 'Verified hours', value: verifiedHours },
              { label: 'Pending verification', value: totalHours - verifiedHours },
            ].map((stat) => (
              <div key={stat.label} className="flex items-baseline justify-between gap-4 border-b border-line py-4 first:pt-0 last:border-0 last:pb-0">
                <dt className="text-ink-soft">{stat.label}</dt>
                <dd className="font-display text-[2rem] font-semibold leading-none tracking-[-0.04em] tabular-nums">
                  {loading ? '..' : formatHours(stat.value)}
                </dd>
              </div>
            ))}
          </dl>
        </Panel>
      </div>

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
                  <td className={`${table.td} whitespace-nowrap text-[0.9375rem] text-ink-soft`}>{formatDate(entry.date)}</td>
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
                  <td className={`${table.td} whitespace-nowrap tabular-nums font-semibold max-md:ml-auto`}>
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
