import type { ReactNode } from 'react'
import { AlertTriangle, Check, CheckCircle2, Clock } from 'lucide-react'

/** Building blocks shared by the member portal and the admin area. */

export function PageHead({
  title,
  children,
  action,
}: {
  title: ReactNode
  children?: ReactNode
  action?: ReactNode
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-5">
      <div>
        <h1 className="title-lg">{title}</h1>
        {children && <p className="mt-1.5 text-ink-soft">{children}</p>}
      </div>
      {action}
    </div>
  )
}

export function Panel({
  title,
  action,
  children,
  className = '',
}: {
  title?: ReactNode
  action?: ReactNode
  children: ReactNode
  className?: string
}) {
  return (
    <section className={className}>
      {(title || action) && (
        <div className="mb-3 flex min-h-11 flex-wrap items-center justify-between gap-3">
          {title && <h2 className="title-md">{title}</h2>}
          {action}
        </div>
      )}
      {children}
    </section>
  )
}

/** A row of figures between two rules. */
export function Readouts({ items }: { items: { label: string; value: ReactNode }[] }) {
  return (
    <dl className={`grid grid-cols-2 gap-x-6 gap-y-6 border-y border-line py-6 ${items.length === 3 ? 'sm:grid-cols-3' : 'md:grid-cols-4'}`}>
      {items.map((item) => (
        <div key={item.label} className="flex flex-col-reverse justify-end gap-1">
          <dt className="text-[0.9375rem] leading-snug text-ink-soft">{item.label}</dt>
          <dd className="font-display text-[2rem] font-semibold leading-none tracking-[-0.04em] tabular-nums">{item.value}</dd>
        </div>
      ))}
    </dl>
  )
}

export function HoursPill({ verified }: { verified: boolean }) {
  return verified ? (
    <span className="pill border-sky text-sky">
      <Check size={13} strokeWidth={2.75} aria-hidden="true" />
      Verified
    </span>
  ) : (
    <span className="pill border-[#7a848c] text-ink">
      <Clock size={13} strokeWidth={2.25} aria-hidden="true" />
      Pending
    </span>
  )
}

export function GrantedPill() {
  return <span className="pill border-[#7a848c] text-ink">Granted</span>
}

export function ProjectPill({ status }: { status?: string | null }) {
  const tone =
    status === 'active'
      ? 'border-sky text-sky'
      : status === 'upcoming'
        ? 'border-[#7a848c] text-ink'
        : 'border-line text-ink-soft'
  return <span className={`pill capitalize ${tone}`}>{status}</span>
}

export function Notice({ kind, children }: { kind: 'error' | 'success'; children: ReactNode }) {
  const error = kind === 'error'
  const Icon = error ? AlertTriangle : CheckCircle2
  return (
    <div
      role={error ? 'alert' : 'status'}
      className={`flex gap-3 rounded border px-4 py-3 ${error ? 'border-alert bg-alert-bg text-alert' : 'border-sky bg-paper-hi text-ink'}`}
    >
      <Icon className="mt-0.5 shrink-0" size={20} aria-hidden="true" />
      <div className="min-w-0 font-medium">{children}</div>
    </div>
  )
}

export function Empty({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="border-y border-line py-10">
      <p className="font-semibold">{title}</p>
      {children && <div className="mt-1 max-w-md text-ink-soft">{children}</div>}
    </div>
  )
}

export function LoadingRows({ rows = 4 }: { rows?: number }) {
  return (
    <div role="status" aria-label="Loading" className="space-y-3">
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="skeleton h-12 rounded bg-paper-lo" />
      ))}
    </div>
  )
}

export function Avatar({ name }: { name?: string | null }) {
  return (
    <span className="grid h-9 w-9 shrink-0 place-items-center rounded bg-paper-lo text-sm font-semibold" aria-hidden="true">
      {name?.charAt(0).toUpperCase()}
    </span>
  )
}

export function LiveDot() {
  return <span className="live-dot inline-block h-2.5 w-2.5 shrink-0 rounded-full bg-sky" aria-hidden="true" />
}

/* Tables that turn into stacked rows on small screens. */
export const table = {
  table: 'w-full text-left max-md:block',
  head: 'max-md:sr-only',
  th: 'border-b border-line pb-2.5 pr-4 text-sm font-medium text-ink-soft last:pr-0',
  body: 'max-md:block',
  row: 'border-b border-line last:border-0 max-md:flex max-md:flex-wrap max-md:items-center max-md:gap-x-3 max-md:gap-y-1.5 max-md:py-3.5',
  td: 'align-top md:py-3 md:pr-4 md:last:pr-0',
}
