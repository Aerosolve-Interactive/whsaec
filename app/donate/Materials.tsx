'use client'

import { useState } from 'react'

const materials = [
  { name: 'Balsa', use: 'A light wood we cut into glider parts.' },
  { name: 'Foam board', use: 'A stiff, light sheet for test builds and flat parts.' },
  { name: 'Glue', use: 'Holds the wing, tail, and body together.' },
  { name: 'Weights', use: 'They go in the nose, so the glider balances and flies straight.' },
  { name: 'Tools', use: 'What members use to measure, cut, and sand every part.' },
]

/** Tap a material to read what it is for. */
export default function Materials() {
  const [picked, setPicked] = useState(0)
  return (
    <>
      <p className="sr-only">Balsa, foam board, glue, weights, and tools for members to build with.</p>
      <div role="group" aria-label="Materials" className="flex flex-wrap gap-2">
        {materials.map((m, i) => (
          <button
            key={m.name}
            type="button"
            aria-pressed={i === picked}
            onClick={() => setPicked(i)}
            className="chip"
          >
            {m.name}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="stack mt-4">
        {materials.map((m, i) => (
          <p key={m.name} data-on={i === picked || undefined}>{m.use}</p>
        ))}
      </div>
    </>
  )
}
