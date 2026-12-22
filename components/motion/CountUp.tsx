'use client'

import { useEffect, useRef } from 'react'
import { motionOn, whenSeen } from '@/lib/motion'

/**
 * Counts every number in `text` up from zero once, when first seen. The real
 * text is always in the page and holds the width, so nothing shifts and screen
 * readers only ever get the final value.
 */
export default function CountUp({ text, ms = 800 }: { text: string; ms?: number }) {
  const root = useRef<HTMLSpanElement>(null)
  const ghost = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = root.current
    const out = ghost.current
    if (!el || !out) return
    let frame = 0
    const done = () => {
      el.setAttribute('data-seen', '')
      out.textContent = ''
    }
    const stop = whenSeen(el, () => {
      if (!motionOn()) return done()
      const start = performance.now()
      const tick = (now: number) => {
        const t = Math.min(Math.max((now - start) / ms, 0), 1)
        const eased = 1 - (1 - t) ** 3
        out.textContent = text.replace(/\d+(\.\d+)?/g, (n) => (Number(n) * eased).toFixed(n.split('.')[1]?.length ?? 0))
        if (t < 1) frame = requestAnimationFrame(tick)
        else done()
      }
      tick(start)
    })
    return () => {
      stop()
      cancelAnimationFrame(frame)
    }
  }, [text, ms])

  return (
    <span ref={root} className="count-up">
      <span>{text}</span>
      <span ref={ghost} aria-hidden="true" />
    </span>
  )
}
