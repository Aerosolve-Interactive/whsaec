'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { formatDate } from '@/lib/dates'
import {
  SESSION_LABELS,
  computeSessionHours,
  formatElapsed,
  formatClockTime,
  formatHours,
  buildGrantTimestamps,
  isOverlongSession,
  toDateTimeInputValue,
  todayInputValue,
  MAX_GRANT_HOURS,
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
  member_id: string
  verified_by: string | null
  entry_type: string | null
  clock_in_time: string | null
  clock_out_time: string | null
  member_profile: { full_name: string } | null
  projects: { title: string } | null
}

interface ActiveSession {
  id: string
  member_id: string
  project_id: string | null
  session_type: string | null
  clock_in_time: string
  member_profile: { full_name: string } | null
  projects: { title: string } | null
}

interface Member {
  id: string
  full_name: string
  email: string
}

const HOURS_SELECT = `
  *,
  member_profile:profiles!volunteer_hours_member_id_fkey(full_name),
  projects(title)
`

export default function AdminHoursClient() {
  const supabase = createClient()
  const [hours, setHours] = useState<HourEntry[]>([])
  const [activeSessions, setActiveSessions] = useState<ActiveSession[]>([])
  const [members, setMembers] = useState<Member[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'all' | 'pending' | 'verified' | 'granted'>('pending')
  const [now, setNow] = useState(() => new Date())
  const [closingId, setClosingId] = useState<string | null>(null)
  const [currentUserId, setCurrentUserId] = useState<string | null>(null)

  const [listError, setListError] = useState('')
  const [sessionError, setSessionError] = useState('')
  const { confirm, dialog } = useConfirm()

  // --- Grant Hours form state -------------------------------------------
  const [grantOpen, setGrantOpen] = useState(false)
  const [grantMemberId, setGrantMemberId] = useState('')
  const [grantHoursValue, setGrantHoursValue] = useState('')
  const [grantDate, setGrantDate] = useState(() => todayInputValue())
  const [grantTime, setGrantTime] = useState('')
  const [grantReason, setGrantReason] = useState('')
  const [grantNotes, setGrantNotes] = useState('')
  const [granting, setGranting] = useState(false)
  const [grantError, setGrantError] = useState('')
  const [grantSuccess, setGrantSuccess] = useState('')

  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser()
      setCurrentUserId(user?.id ?? null)

      const [hoursRes, sessionsRes, membersRes] = await Promise.all([
        supabase.from('volunteer_hours').select(HOURS_SELECT).order('date', { ascending: false }),
        supabase
          .from('active_clock_sessions')
          .select(`
            *,
            member_profile:profiles!active_clock_sessions_member_id_fkey(full_name),
            projects(title)
          `)
          .order('clock_in_time', { ascending: true }),
        supabase.from('profiles').select('id, full_name, email').order('full_name', { ascending: true }),
      ])
      setHours(hoursRes.data ?? [])
      setActiveSessions(sessionsRes.data ?? [])
      setMembers(membersRes.data ?? [])
      setLoading(false)
    }
    load()
  }, [])

  // Keep "elapsed" times fresh for whoever is currently clocked in.
  useEffect(() => {
    if (activeSessions.length === 0) return
    const interval = setInterval(() => setNow(new Date()), 30000)
    return () => clearInterval(interval)
  }, [activeSessions.length])

  async function refreshHours() {
    const { data } = await supabase
      .from('volunteer_hours')
      .select(HOURS_SELECT)
      .order('date', { ascending: false })
    setHours(data ?? [])
  }

  /**
   * Verifies someone else's entry. Verifying your own is refused here and by a
   * database trigger -- hours created and approved by the same person are not
   * something a college or advisor can rely on.
   */
  async function verifyHour(entry: HourEntry) {
    setListError('')
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return
    if (entry.member_id === user.id) {
      setListError('You cannot verify your own hours. Ask another admin or officer to verify this entry.')
      return
    }

    const { error } = await supabase
      .from('volunteer_hours')
      .update({ verified: true, verified_by: user.id, verified_at: new Date().toISOString() })
      .eq('id', entry.id)

    if (error) {
      setListError(error.message)
      return
    }
    setHours(prev => prev.map(h => h.id === entry.id
      ? { ...h, verified: true, verified_by: user.id }
      : h))
  }

  async function unverifyHour(id: string) {
    await supabase
      .from('volunteer_hours')
      .update({ verified: false, verified_by: null, verified_at: null })
      .eq('id', id)
    setHours(prev => prev.map(h => h.id === id
      ? { ...h, verified: false, verified_by: null }
      : h))
  }

  async function deleteHour(id: string) {
    if (!(await confirm({
      title: 'Delete this entry?',
      body: 'The hours come off the member\u2019s record. This cannot be undone.',
      action: 'Delete entry',
      danger: true,
    }))) return
    await supabase.from('volunteer_hours').delete().eq('id', id)
    setHours(prev => prev.filter(h => h.id !== id))
  }

  async function forceClockOut(session: ActiveSession) {
    if (!(await confirm({
      title: `Clock out ${session.member_profile?.full_name ?? 'this member'} now?`,
      body: 'This submits their session for verification using the current time as the end time.',
      action: 'Clock out now',
    }))) return
    setSessionError('')
    setClosingId(session.id)

    const clockOutTime = new Date()
    const hoursComputed = computeSessionHours(session.clock_in_time, clockOutTime)
    const sessionLabel = session.session_type ? SESSION_LABELS[session.session_type] : null

    const { error } = await supabase.from('volunteer_hours').insert({
      member_id: session.member_id,
      project_id: session.project_id,
      date: session.clock_in_time.slice(0, 10),
      hours: hoursComputed,
      description: sessionLabel ? `${sessionLabel} - (clocked out by admin)` : '(clocked out by admin)',
      notes: 'Member did not clock out; an admin closed this session manually.',
      clock_in_time: session.clock_in_time,
      clock_out_time: clockOutTime.toISOString(),
      entry_type: 'clocked',
    })

    if (!error) {
      await supabase.from('active_clock_sessions').delete().eq('id', session.id)
      setActiveSessions(prev => prev.filter(s => s.id !== session.id))
      await refreshHours()
    } else {
      setSessionError(error.message)
    }
    setClosingId(null)
  }

  /** Ends a session without logging any hours for it. */
  async function discardSession(session: ActiveSession) {
    if (!(await confirm({
      title: `Discard the session for ${session.member_profile?.full_name ?? 'this member'}?`,
      body: 'No hours will be logged for it. This cannot be undone.',
      action: 'Discard session',
      danger: true,
    }))) return
    setSessionError('')
    setClosingId(session.id)
    const { error } = await supabase.from('active_clock_sessions').delete().eq('id', session.id)
    if (error) {
      setSessionError(error.message)
    } else {
      setActiveSessions(prev => prev.filter(s => s.id !== session.id))
    }
    setClosingId(null)
  }

  /**
   * Grants hours directly to a member. Unlike a clocked session these hours are
   * not derived from a timer, so the entry records who granted them and why,
   * and lands already verified -- an admin granting hours IS the verification.
   */
  async function grantHours(e: React.FormEvent) {
    e.preventDefault()
    setGrantError('')
    setGrantSuccess('')

    const amount = Number(grantHoursValue)
    if (!grantMemberId) return setGrantError('Choose which member these hours are for.')
    if (!Number.isFinite(amount) || amount <= 0) return setGrantError('Enter an hours amount greater than 0.')
    if (amount > MAX_GRANT_HOURS) return setGrantError(`A single grant cannot exceed ${MAX_GRANT_HOURS} hours.`)
    if (!grantDate) return setGrantError('Pick the date these hours were earned.')
    if (!grantReason.trim()) return setGrantError('A reason is required so the entry holds up on a college hour report.')

    const stamps = buildGrantTimestamps(grantDate, grantTime, amount)
    if (!stamps) return setGrantError('That date and time combination is not valid.')

    setGranting(true)
    const { data: { user } } = await supabase.auth.getUser()

    // Granting to yourself lands as pending: another admin has to verify it.
    // Auto-verifying here would mean hours created and approved by the same
    // person, which is exactly what the clock-in system exists to prevent.
    const isSelfGrant = user?.id === grantMemberId

    const { error } = await supabase.from('volunteer_hours').insert({
      member_id: grantMemberId,
      date: grantDate,
      hours: amount,
      description: grantReason.trim(),
      notes: grantNotes.trim(),
      verified: !isSelfGrant,
      verified_by: isSelfGrant ? null : (user?.id ?? null),
      verified_at: isSelfGrant ? null : new Date().toISOString(),
      entry_type: 'admin_grant',
      granted_by: user?.id ?? null,
      clock_in_time: stamps.clockIn,
      clock_out_time: stamps.clockOut,
    })

    if (error) {
      setGrantError(error.message)
      setGranting(false)
      return
    }

    const memberName = members.find(m => m.id === grantMemberId)?.full_name ?? 'member'
    setGrantSuccess(
      isSelfGrant
        ? `Granted ${formatHours(amount)} hrs to yourself. It is pending until another admin verifies it.`
        : `Granted ${formatHours(amount)} hrs to ${memberName}.`
    )
    setGrantMemberId('')
    setGrantHoursValue('')
    setGrantTime('')
    setGrantReason('')
    setGrantNotes('')
    setGrantDate(todayInputValue())
    await refreshHours()
    setGranting(false)
  }

  const memberName = (id: string | null) =>
    id ? members.find(m => m.id === id)?.full_name ?? 'another admin' : null

  const filtered = hours.filter(h => {
    if (filter === 'pending') return !h.verified
    if (filter === 'verified') return h.verified
    if (filter === 'granted') return h.entry_type === 'admin_grant'
    return true
  })

  const counts = {
    pending: hours.filter(h => !h.verified).length,
    verified: hours.filter(h => h.verified).length,
    granted: hours.filter(h => h.entry_type === 'admin_grant').length,
    all: hours.length,
  }

  return (
    <div className="space-y-6">
      {dialog}
      <PageHead
        title="Hours"
        action={
          <button
            type="button"
            onClick={() => { setGrantOpen(o => !o); setGrantError(''); setGrantSuccess('') }}
            aria-expanded={grantOpen}
            className={`btn btn-sm ${grantOpen ? 'btn-line' : 'btn-ink'}`}
          >
            {grantOpen ? 'Close' : 'Grant hours'}
          </button>
        }
      >
        {loading ? 'Loading...' : `${hours.length} total entries`}
      </PageHead>

      {grantOpen && (
        <Panel title="Grant hours">
          <p className="-mt-2 mb-7 max-w-2xl text-ink-soft">
            For hours earned outside a clock-in session. The entry is recorded as admin-granted,
            stamped with your name, and counts as verified immediately. Hours you grant to yourself
            stay pending until another admin verifies them.
          </p>

          <form onSubmit={grantHours} className="space-y-5">
            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label htmlFor="grant-member" className="field-label">Member</label>
                <select id="grant-member" value={grantMemberId} onChange={(e) => setGrantMemberId(e.target.value)} className="field">
                  <option value="">Select a member</option>
                  {members.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.full_name}{m.email ? ` (${m.email})` : ''}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="grant-hours" className="field-label">Hours</label>
                <input
                  id="grant-hours"
                  type="number"
                  step="0.25"
                  min="0.25"
                  max={MAX_GRANT_HOURS}
                  value={grantHoursValue}
                  onChange={(e) => setGrantHoursValue(e.target.value)}
                  placeholder="e.g. 3.5"
                  className="field"
                />
              </div>

              <div>
                <label htmlFor="grant-date" className="field-label">Date earned</label>
                <input id="grant-date" type="date" value={grantDate} onChange={(e) => setGrantDate(e.target.value)} className="field" />
              </div>

              <div>
                <label htmlFor="grant-time" className="field-label">
                  Start time <span className="font-normal text-ink-soft">(optional)</span>
                </label>
                <input id="grant-time" type="time" value={grantTime} onChange={(e) => setGrantTime(e.target.value)} className="field" />
              </div>
            </div>

            <div>
              <label htmlFor="grant-reason" className="field-label">Reason</label>
              <input
                id="grant-reason"
                type="text"
                value={grantReason}
                onChange={(e) => setGrantReason(e.target.value)}
                placeholder="e.g. Ran the glider build station at the Frisco library STEM night"
                aria-describedby="grant-reason-hint"
                className="field"
              />
              <p id="grant-reason-hint" className="field-hint">
                Be specific. This is the line a college sees on an hour verification report.
              </p>
            </div>

            <div>
              <label htmlFor="grant-notes" className="field-label">Notes <span className="font-normal text-ink-soft">(optional)</span></label>
              <textarea
                id="grant-notes"
                value={grantNotes}
                onChange={(e) => setGrantNotes(e.target.value)}
                rows={2}
                placeholder="Any context worth keeping on the record"
                className="field"
              />
            </div>

            {grantError && <Notice kind="error">{grantError}</Notice>}
            {grantSuccess && <Notice kind="success">{grantSuccess}</Notice>}

            <button type="submit" disabled={granting} className="btn btn-ink max-sm:w-full">
              {granting ? 'Granting...' : 'Grant hours'}
            </button>
          </form>
        </Panel>
      )}

      {activeSessions.length > 0 && (
        <Panel title="Currently clocked in">
          {sessionError && <div className="mb-5"><Notice kind="error">{sessionError}</Notice></div>}
          <ul>
            {activeSessions.map((session) => (
              <li key={session.id} className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-line py-4 first:pt-0 last:border-0 last:pb-0">
                <div className="flex min-w-0 items-start gap-3">
                  <span className="pt-0.5"><LiveDot /></span>
                  <div>
                    <p className="font-semibold leading-snug">{session.member_profile?.full_name ?? 'Unknown'}</p>
                    <p className="text-[0.9375rem] text-ink-soft">
                      {session.session_type ? SESSION_LABELS[session.session_type] : session.projects?.title ?? 'Session'}
                      , since {formatClockTime(session.clock_in_time)}
                      {isOverlongSession(session.clock_in_time, now) &&
                        ` on ${formatDate(toDateTimeInputValue(new Date(session.clock_in_time)))}`}
                    </p>
                    {isOverlongSession(session.clock_in_time, now) && (
                      <p className="mt-1 max-w-lg text-[0.9375rem]">
                        Probably forgot to clock out. They can enter their finish time on My Hours, or you
                        can discard this and use Grant hours.
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-5 max-sm:w-full max-sm:justify-between">
                  <span className="tabular-nums text-xl tracking-[-0.04em]">{formatElapsed(session.clock_in_time, now)}</span>
                  <span className="flex items-center gap-1">
                    {!isOverlongSession(session.clock_in_time, now) && (
                      <button
                        type="button"
                        onClick={() => forceClockOut(session)}
                        disabled={closingId === session.id}
                        className="btn btn-sm btn-line"
                      >
                        {closingId === session.id ? 'Clocking out...' : 'Clock out now'}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => discardSession(session)}
                      disabled={closingId === session.id}
                      aria-label={`Discard the session for ${session.member_profile?.full_name ?? 'Unknown'}`}
                      className="min-h-11 rounded px-3 font-medium text-alert hover:bg-alert-bg"
                    >
                      Discard
                    </button>
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </Panel>
      )}

      <Panel>
        <div role="group" aria-label="Filter entries" className="mb-5 flex rounded bg-paper-lo p-1 sm:w-fit">
          {(['pending', 'verified', 'granted', 'all'] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={`min-h-11 flex-1 whitespace-nowrap rounded-xs px-2.5 font-semibold capitalize transition-colors sm:px-4 ${
                filter === f ? 'bg-ink text-white' : 'text-ink hover:bg-white'
              }`}
            >
              {f}
              {!loading && (
                <span className="ml-1.5 font-normal tabular-nums max-sm:hidden">{counts[f]}</span>
              )}
            </button>
          ))}
        </div>

        {listError && <div className="mb-5"><Notice kind="error">{listError}</Notice></div>}

        {loading ? (
          <LoadingRows />
        ) : filtered.length === 0 ? (
          <Empty title="No entries found.">
            {filter === 'pending' ? 'Nothing is waiting to be verified.' : 'Try another filter.'}
          </Empty>
        ) : (
          <table className={table.table}>
            <thead className={table.head}>
              <tr>
                <th className={table.th}>Date</th>
                <th className={table.th}>Member and work</th>
                <th className={table.th}>Hours</th>
                <th className={table.th}>Status</th>
                <th className={table.th}><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody className={table.body}>
              {filtered.map((entry) => (
                <tr key={entry.id} className={table.row}>
                  <td className={`${table.td} whitespace-nowrap text-[0.9375rem] text-ink-soft`}>
                    {formatDate(entry.date)}
                    {entry.clock_in_time && entry.clock_out_time && (
                      <span className="block font-sans max-md:ml-2 max-md:inline">
                        {formatClockTime(entry.clock_in_time)} to {formatClockTime(entry.clock_out_time)}
                      </span>
                    )}
                  </td>
                  <td className={`${table.td} max-md:order-first max-md:basis-full`}>
                    <p className="font-semibold leading-snug">{entry.member_profile?.full_name ?? 'Unknown'}</p>
                    <p className="text-[0.9375rem] text-ink-soft [overflow-wrap:anywhere]">
                      {entry.description}{entry.notes ? `. ${entry.notes}` : ''}
                    </p>
                    {entry.verified && entry.verified_by && (
                      <p className="text-sm text-ink-soft">Verified by {memberName(entry.verified_by)}</p>
                    )}
                  </td>
                  <td className={`${table.td} whitespace-nowrap tabular-nums font-semibold max-md:ml-auto`}>
                    {formatHours(Number(entry.hours))}<span className="font-normal text-ink-soft"> hrs</span>
                  </td>
                  <td className={table.td}>
                    <span className="flex flex-wrap gap-1.5">
                      <HoursPill verified={entry.verified} />
                      {entry.entry_type === 'admin_grant' && <GrantedPill />}
                    </span>
                  </td>
                  <td className={`${table.td} max-md:ml-auto md:py-2!`}>
                    <span className="flex items-center gap-2 md:justify-end">
                      {entry.verified ? (
                        <button type="button" onClick={() => unverifyHour(entry.id)} className="btn btn-sm btn-line">
                          Unverify
                        </button>
                      ) : entry.member_id === currentUserId ? (
                        <span className="max-w-40 text-sm leading-snug text-ink-soft">
                          Yours. Needs another admin or officer.
                        </span>
                      ) : (
                        <button type="button" onClick={() => verifyHour(entry)} className="btn btn-sm btn-ink">
                          Verify
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => deleteHour(entry.id)}
                        aria-label={`Delete entry for ${entry.member_profile?.full_name ?? 'Unknown'} on ${entry.date}`}
                        className="min-h-11 rounded px-3 font-medium text-alert hover:bg-alert-bg"
                      >
                        Delete
                      </button>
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
