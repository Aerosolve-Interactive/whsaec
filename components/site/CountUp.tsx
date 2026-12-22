'use client'

import { useEffect, useRef } from 'react'

interface CountUpProps {
  value: number
  suffix?: string
  decimals?: number
  durationMs?: number
}

/**
 * Renders the real number on the server, so it is right before (and without)
 * any script. If it is still below the fold when the page loads, it counts up
 * over the last stretch as it scrolls into view. It never starts from 0, so a
 * screenshot or a crawler can't catch a misleading figure.
 */
export default function CountUp({ value, suffix = '', decimals = 0, durationMs = 1100 }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || value === 0) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (el.getBoundingClientRect().top < window.innerHeight) return

    const show = (n: number) => {
      el.textContent = n.toFixed(decimals) + suffix
    }
    const from = value * 0.7
    let frame = 0

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      const start = performance.now()
      const tick = (t: number) => {
        const progress = Math.min(1, Math.max(0, (t - start) / durationMs))
        show(from + (value - from) * (1 - Math.pow(1 - progress, 3)))
        if (progress < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    })
    observer.observe(el)

    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      show(value)
    }
  }, [value, suffix, decimals, durationMs])

  return (
    <span ref={ref} className="tabular-nums">
      {value.toFixed(decimals)}
      {suffix}
    </span>
  )
}
