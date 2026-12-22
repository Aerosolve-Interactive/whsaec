import { Fragment, type CSSProperties, type ReactNode } from 'react'

/**
 * One line of a headline that rises from behind a mask. Put it in an element
 * with the `load-lines` class to run on load, or in <Reveal kind="lines"> to
 * run when seen.
 */
export default function Line({ i = 0, className = '', children }: { i?: number; className?: string; children: ReactNode }) {
  return (
    <span className={`line ${className}`}>
      <span className="line-in" style={{ '--i': i } as CSSProperties}>{children}</span>
    </span>
  )
}

/** The same, word by word, for headlines that wrap differently on every screen. */
export function Words({ children }: { children: string }) {
  return children.split(' ').map((word, i) => (
    <Fragment key={i}>
      {i > 0 && ' '}
      <Line i={i * 0.75} className="inline-block">{word}</Line>
    </Fragment>
  ))
}
