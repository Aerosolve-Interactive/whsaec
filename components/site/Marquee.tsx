'use client'

import { useState } from 'react'
import { Pause, Play } from 'lucide-react'

const words = ['Lift', 'Drag', 'Balance', 'Build', 'Test', 'Give']

/**
 * One slow line of what we work on. Pauses under the pointer, and with a
 * button for keyboards. With reduced motion it is a plain list.
 */
export default function Marquee() {
  const [paused, setPaused] = useState(false)
  const Icon = paused ? Play : Pause
  return (
    <div className="marquee relative overflow-clip bg-paper" data-paused={paused || undefined}>
      <p className="sr-only">{words.join(', ')}.</p>
      <div className="marquee-track shout-lg" aria-hidden="true">
        {Array.from({ length: 8 }, (_, set) => (
          <span key={set} className="marquee-set">
            {words.map((word) => (
              <span key={word}>
                {word}
                <span className="text-sky-field">·</span>
              </span>
            ))}
          </span>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        className="btn btn-sm btn-line absolute! right-5 top-1/2 -translate-y-1/2 not-focus-visible:sr-only motion-reduce:hidden"
      >
        <Icon size={18} aria-hidden="true" />
        {paused ? 'Play' : 'Pause'}
      </button>
    </div>
  )
}
