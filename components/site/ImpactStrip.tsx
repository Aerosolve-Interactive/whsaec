import { getImpactStats } from '@/lib/impact'
import { ACTIVE_MEMBERS, NONPROFITS_PARTNERED } from '@/lib/site'
import CountUp from './CountUp'

function Cell({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col-reverse justify-end gap-1.5 border-l border-paper/20 py-1 pl-4 md:pl-6">
      <dt className="text-sm leading-snug text-fog md:text-[0.9375rem]">{label}</dt>
      <dd className="flex min-h-[2.75rem] items-end font-mono text-[2rem] leading-none tracking-[-0.05em] md:min-h-12 md:text-[2.75rem]">
        {children}
      </dd>
    </div>
  )
}

/** Shown when a live number could not be read. Never a stand-in 0. */
const Unavailable = () => (
  <span className="text-base leading-snug tracking-normal text-fog">Count updating</span>
)

const grid = 'grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4'

export async function ImpactStrip() {
  const { verifiedHours, projects } = await getImpactStats()

  return (
    <dl className={grid}>
      <Cell label={projects === 1 ? 'Project launched' : 'Projects launched'}>
        {projects ? <CountUp value={projects} /> : <Unavailable />}
      </Cell>
      <Cell label="Active members">
        <CountUp {...ACTIVE_MEMBERS} />
      </Cell>
      <Cell label="Verified volunteer hours">
        {verifiedHours ? (
          <CountUp value={verifiedHours} decimals={Number.isInteger(verifiedHours) ? 0 : 1} />
        ) : (
          <Unavailable />
        )}
      </Cell>
      <Cell label="Nonprofit partners">
        {NONPROFITS_PARTNERED > 0 ? (
          <CountUp value={NONPROFITS_PARTNERED} />
        ) : (
          <a href="/contact#partner" className="tlink inline-flex min-h-11 items-end pb-0.5 font-sans text-base leading-snug tracking-normal">
            Be our first
          </a>
        )}
      </Cell>
    </dl>
  )
}

export function ImpactStripSkeleton() {
  return (
    <dl className={grid} aria-label="Loading current totals">
      {['Projects launched', 'Active members', 'Verified volunteer hours', 'Nonprofit partners'].map((label) => (
        <Cell key={label} label={label}>
          <span className="skeleton block h-8 w-20 rounded bg-ink-700 md:h-10" />
        </Cell>
      ))}
    </dl>
  )
}
