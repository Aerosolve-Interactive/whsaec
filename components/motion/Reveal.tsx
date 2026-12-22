'use client'

import { useEffect, useRef, type CSSProperties, type HTMLAttributes } from 'react'
import { whenSeen } from '@/lib/motion'

type Props = HTMLAttributes<HTMLElement> & {
  as?: 'div' | 'li' | 'tr' | 'section' | 'h2' | 'h3' | 'p' | 'dl' | 'dd' | 'ol' | 'ul'
  /**
   * rise: fades and lifts. row: its top rule grows and its contents rise.
   * lines: <Line> children come up from behind a mask. wipe: uncovers from the left.
   */
  kind?: 'rise' | 'row' | 'lines' | 'wipe'
  /** Place in a staggered group, from 0. */
  i?: number
}

/** Animates its contents once, when first seen. See lib/motion.ts for the fallbacks. */
export default function Reveal({ as = 'div', kind = 'rise', i = 0, style, ...rest }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (el) return whenSeen(el, () => el.setAttribute('data-seen', ''))
  }, [])
  const Tag = as as 'div'
  return <Tag ref={ref} data-reveal={kind} style={{ ...style, '--i': i } as CSSProperties} {...rest} />
}
