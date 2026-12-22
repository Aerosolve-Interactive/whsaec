'use client'

import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react'

export interface Build {
  name: string
  line: string
  learn: string[]
  where: string
  drawing: ReactNode
}

/** Pick a kind of build, see the drawing and what it teaches. */
export default function Workbench({ builds }: { builds: Build[] }) {
  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])

  function onKeyDown(e: KeyboardEvent) {
    const last = builds.length - 1
    const next = {
      ArrowDown: active === last ? 0 : active + 1,
      ArrowRight: active === last ? 0 : active + 1,
      ArrowUp: active === 0 ? last : active - 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[e.key]
    if (next === undefined) return
    e.preventDefault()
    setActive(next)
    tabs.current[next]?.focus()
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] lg:gap-14">
      <div role="tablist" aria-label="Kinds of builds" onKeyDown={onKeyDown} className="flex flex-wrap gap-2 lg:h-full lg:flex-col lg:gap-0">
        {builds.map((b, i) => (
          <button
            key={b.name}
            ref={(el) => {
              tabs.current[i] = el
            }}
            type="button"
            role="tab"
            id={`build-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`build-panel-${i}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={`min-h-11 rounded-[0.625rem] border px-4 text-left font-medium transition-colors duration-200 lg:rounded-none lg:border-0 lg:border-l-[3px] lg:flex-1 lg:py-4 lg:pl-7 lg:font-display lg:text-[clamp(1.75rem,3vw,2.75rem)] lg:font-semibold lg:leading-[1.1] lg:tracking-[-0.034em] ${
              i === active
                ? 'border-orange bg-paper text-ink lg:bg-transparent lg:text-paper'
                : 'border-paper/30 text-fog hover:text-paper lg:border-paper/20 lg:text-fog-mute'
            }`}
          >
            {b.name}
          </button>
        ))}
      </div>

      {builds.map((b, i) => (
        <div
          key={b.name}
          role="tabpanel"
          id={`build-panel-${i}`}
          aria-labelledby={`build-tab-${i}`}
          hidden={i !== active}
          tabIndex={0}
          className="swap overflow-hidden rounded-[1.25rem] bg-paper-hi text-ink"
        >
          <div className="grid-paper aspect-[16/11] bg-balsa-lo p-4 md:p-6">{b.drawing}</div>
          <div className="p-6 md:p-9">
            <p className="display-sm">{b.line}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {b.learn.map((t) => (
                <li key={t} className="rounded-lg bg-paper-lo px-3 py-1.5 text-[0.9375rem]">{t}</li>
              ))}
            </ul>
            <p className="mt-5 text-[0.9375rem] text-ink-soft">In the curriculum: {b.where}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
