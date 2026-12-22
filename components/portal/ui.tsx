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
        <h1 className="display-lg">{title}</h1>
        {children && <p className="mt-3 text-ink-soft">{children}</p>}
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
    <section className={`sheet p-5 md:p-8 ${className}`}>
      {(title || action) && (
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          {title && <h2 className="display-sm">{title}</h2>}
          {action}
        </div>
      )}
      {children}
    </section>
  )
}

/** A row of figures separated by rules, like the strip on the homepage. */
export function Readouts({ items }: { items: { label: string; value: ReactNode }[] }) {
  return (
    <dl className={`grid grid-cols-2 gap-x-4 gap-y-7 ${items.length === 3 ? 'sm:grid-cols-3' : 'md:grid-cols-4'}`}>
      {items.map((item) => (
        <div key={item.label} className="flex flex-col-reverse justify-end gap-1 border-l-[1.5px] border-ink/25 pl-4">
          <dt className="text-[0.9375rem] leading-snug text-ink-soft">{item.label}</dt>
          <dd className="font-mono text-[2rem] leading-none tracking-[-0.06em] tabular-nums md:text-[2.5rem]">{item.value}</dd>
        </div>
      ))}
    </dl>
  )
}

export function HoursPill({ verified }: { verified: boolean }) {
  return verified ? (
    <span className="pill bg-ok-bg text-ok">
      <Check size={13} strokeWidth={2.75} aria-hidden="true" />
      Verified
    </span>
  ) : (
    <span className="pill bg-balsa-lo text-ink">
      <Clock size={13} strokeWidth={2.25} aria-hidden="true" />
      Pending
    </span>
  )
}

export function GrantedPill() {
  return <span className="pill bg-sky/20 text-sky-deep">Granted</span>
}

export function ProjectPill({ status }: { status?: string | null }) {
  const tone =
    status === 'active'
      ? 'bg-ok-bg text-ok'
      : status === 'upcoming'
        ? 'bg-sky/20 text-sky-deep'
        : 'bg-paper-lo text-ink-soft'
  return <span className={`pill capitalize ${tone}`}>{status}</span>
}

export function Notice({ kind, children }: { kind: 'error' | 'success'; children: ReactNode }) {
  const error = kind === 'error'
  const Icon = error ? AlertTriangle : CheckCircle2
  return (
    <div
      role={error ? 'alert' : 'status'}
      className={`flex gap-3 rounded-[0.625rem] px-4 py-3 ${error ? 'bg-alert-bg text-alert' : 'bg-ok-bg text-ok'}`}
    >
      <Icon className="mt-0.5 shrink-0" size={20} aria-hidden="true" />
      <div className="min-w-0 font-medium">{children}</div>
    </div>
  )
}

export function Empty({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="rounded-[0.625rem] border-2 border-dashed border-ink/25 px-6 py-10 text-center">
      <p className="font-semibold">{title}</p>
      {children && <div className="mx-auto mt-2 max-w-md text-ink-soft">{children}</div>}
    </div>
  )
}

export function LoadingRows({ rows = 4 }: { rows?: number }) {
  return (
    <div role="status" aria-label="Loading" className="space-y-3">
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="skeleton h-14 rounded-[0.625rem] bg-paper-lo" />
      ))}
    </div>
  )
}

export function Avatar({ name }: { name?: string | null }) {
  return (
    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink font-mono text-sm font-semibold text-paper" aria-hidden="true">
      {name?.charAt(0).toUpperCase()}
    </span>
  )
}

export function LiveDot() {
  return <span className="live-dot inline-block h-2.5 w-2.5 shrink-0 rounded-full bg-orange" aria-hidden="true" />
}

/* Tables that turn into stacked rows on small screens. */
export const table = {
  table: 'w-full text-left max-md:block',
  head: 'max-md:sr-only',
  th: 'border-b-[1.5px] border-ink pb-3 pr-4 text-sm font-semibold last:pr-0',
  body: 'max-md:block',
  row: 'border-b border-line last:border-0 max-md:flex max-md:flex-wrap max-md:items-center max-md:gap-x-3 max-md:gap-y-1.5 max-md:py-4',
  td: 'align-top md:py-4 md:pr-4 md:last:pr-0',
}
