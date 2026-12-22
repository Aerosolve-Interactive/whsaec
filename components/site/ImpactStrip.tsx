import Link from 'next/link'
import CountUp from '@/components/motion/CountUp'
import Reveal from '@/components/motion/Reveal'
import { getImpactStats } from '@/lib/impact'
import { ACTIVE_MEMBERS, NONPROFITS_PARTNERED } from '@/lib/site'

function Cell({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col-reverse justify-end gap-2">
      <dt className="leading-snug text-ink-soft">{label}</dt>
      <dd className="flex h-14 items-end font-display text-[3.25rem] font-bold leading-[0.85] tracking-[-0.05em] tabular-nums md:h-20 md:text-[4.75rem]">
        {children}
      </dd>
    </div>
  )
}

/** Shown when a live number could not be read. Never a stand-in 0. */
const Unavailable = () => (
  <span className="font-sans text-lg font-medium leading-snug tracking-normal">Count updating</span>
)

const strip = 'grid grid-cols-2 gap-x-6 gap-y-9 py-10 md:grid-cols-4 md:py-14'

export async function ImpactStrip() {
  const { verifiedHours, projects } = await getImpactStats()

  return (
    <div className="wrap">
      <Reveal kind="row" className="rule rule-thin" />
      <dl className={strip}>
        <Cell label={projects === 1 ? 'project started' : 'projects started'}>
          {projects ? <CountUp text={`${projects}`} /> : <Unavailable />}
        </Cell>
        <Cell label="active members">
          <CountUp text={`${ACTIVE_MEMBERS.value}${ACTIVE_MEMBERS.suffix}`} />
        </Cell>
        <Cell label="volunteer hours verified">
          {verifiedHours ? (
            <CountUp text={verifiedHours.toFixed(Number.isInteger(verifiedHours) ? 0 : 1)} />
          ) : (
            <Unavailable />
          )}
        </Cell>
        <Cell label="nonprofit partners">
          {NONPROFITS_PARTNERED > 0 ? (
            NONPROFITS_PARTNERED
          ) : (
            <Link href="/contact#partner" className="tlink inline-flex min-h-11 items-end font-sans text-lg leading-snug tracking-normal">
              Be our first
            </Link>
          )}
        </Cell>
      </dl>
      <Reveal kind="row" className="rule rule-thin" />
    </div>
  )
}

export function ImpactStripSkeleton() {
  return (
    <div className="wrap">
      <div className="rule rule-thin" />
      <dl className={strip} aria-label="Loading current totals">
        {['projects started', 'active members', 'volunteer hours verified', 'nonprofit partners'].map((label) => (
          <Cell key={label} label={label}>
            <span className="skeleton block h-10 w-24 rounded bg-paper-lo md:h-14" />
          </Cell>
        ))}
      </dl>
      <div className="rule rule-thin" />
    </div>
  )
}
