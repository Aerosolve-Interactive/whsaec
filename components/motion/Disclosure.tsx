'use client'

import { useRef, type MouseEvent, type ReactNode } from 'react'
import { Plus } from 'lucide-react'

/**
 * A question that opens to its answer. It is a plain <details>, so it works
 * without JavaScript. With it, the height glides instead of jumping.
 */
export default function Disclosure({ title, open, children }: { title: string; open?: boolean; children: ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null)
  const motion = useRef<Animation>(null)

  function toggle(e: MouseEvent<HTMLElement>) {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    e.preventDefault()
    const closing = el.open && !('closing' in el.dataset)
    const from = el.offsetHeight
    motion.current?.cancel()
    el.open = true
    el.toggleAttribute('data-closing', closing)
    const to = closing ? e.currentTarget.offsetHeight + el.offsetHeight - el.clientHeight : el.offsetHeight
    motion.current = el.animate(
      [
        { height: `${from}px`, overflow: 'hidden' },
        { height: `${to}px`, overflow: 'hidden' },
      ],
      { duration: closing ? 220 : 320, easing: 'cubic-bezier(0.215, 0.61, 0.355, 1)' }
    )
    motion.current.onfinish = () => {
      if (closing) el.open = false
      el.removeAttribute('data-closing')
    }
  }

  return (
    <details ref={ref} open={open} className="disclosure border-t border-line last:border-b">
      <summary
        onClick={toggle}
        className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 [&::-webkit-details-marker]:hidden"
      >
        <h3 className="title-md">{title}</h3>
        <Plus className="shrink-0" size={22} aria-hidden="true" />
      </summary>
      <p className="answer max-w-2xl pb-6 text-lg leading-normal">{children}</p>
    </details>
  )
}
