'use client'

import { useEffect, useState } from 'react'

/** Stays under the header and underlines the season you are reading. */
export default function SeasonIndex({ seasons }: { seasons: { id: string; label: string }[] }) {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const sections = seasons.map((s) => document.getElementById(s.id))
    // A band across the upper part of the window. The season crossing it is current.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(sections.indexOf(entry.target as HTMLElement))
      },
      { rootMargin: '-30% 0px -69% 0px' }
    )
    sections.forEach((el) => el && observer.observe(el))
    return () => observer.disconnect()
  }, [seasons])

  return (
    <nav aria-label="Seasons" className="sticky top-14 z-30 bg-paper">
      <ol className="wrap relative grid grid-cols-4">
        {seasons.map((s, i) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              aria-current={i === active ? 'true' : undefined}
              className="flex min-h-14 items-center text-ink-soft transition-colors duration-150 hover:text-ink aria-current:font-semibold aria-current:text-ink md:text-lg"
            >
              {s.label}
            </a>
          </li>
        ))}
        <li aria-hidden="true" className="absolute inset-x-5 bottom-0 h-[3px] md:inset-x-10 bg-line">
          <span className="season-mark block h-full w-1/4 bg-ink" style={{ transform: `translateX(${active * 100}%)` }} />
        </li>
      </ol>
    </nav>
  )
}
