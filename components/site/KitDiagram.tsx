import type { CSSProperties, ReactNode } from 'react'

/**
 * The glider kit as an exploded line drawing. Each part is a thin plate in
 * real proportions, projected to the page here, so the parts line up when they
 * slide together. The sliding is tied to the --kit scroll timeline of whatever
 * the drawing sits in (.kit-story). Without one it shows the finished glider.
 */
type Vec = [x: number, y: number, z: number]

// x runs nose to tail, y wing tip to wing tip (positive is nearer), z up.
const flat = ([x, y, z]: Vec): [number, number] => [150 + x * 0.98 + y * 0.6, 262 - x * 0.3 + y * 0.46 - z * 0.98]
const poly = (points: Vec[]) => points.map((p) => flat(p).map((n) => n.toFixed(1)).join(' ')).join('L')

/** A plate: its far face, its edges, then its near face on top. */
function Plate({ face, depth }: { face: Vec[]; depth: Vec }) {
  const back = face.map(([x, y, z]) => [x + depth[0], y + depth[1], z + depth[2]] as Vec)
  const d = [back, ...face.map((p, i) => [p, face[(i + 1) % face.length], back[(i + 1) % face.length], back[i]]), face]
  return d.map((points, i) => <path key={i} d={`M${poly(points)}Z`} />)
}

/** `from` is how far the part starts from home. `at` is its label, `line` the leader to it. */
function Part({ name, i, from, at, line, children }: {
  name: string
  i: number
  from: [number, number]
  at: [number, number]
  line: string
  children: ReactNode
}) {
  return (
    <g className="kit-part" style={{ '--dx': `${from[0]}px`, '--dy': `${from[1]}px`, '--i': i } as CSSProperties}>
      {children}
      <g className="kit-label">
        <path d={line} />
        <text x={at[0]} y={at[1]} textAnchor="middle">{name}</text>
      </g>
    </g>
  )
}

export default function KitDiagram({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="30 36 500 384"
      className={`kit ${className}`}
      role="img"
      aria-label="Line drawing of the glider kit: fuselage, wing, stabilizer, fin, nose weights, and launch stick."
    >
      <Part name="Launch stick" i={0} from={[-10, 26]} at={[240, 400]} line="M240 352V380">
        <Plate face={[[-10, 60, -78], [120, 60, -78], [120, 60, -70], [-10, 60, -70]]} depth={[0, -6, 0]} />
      </Part>
      <Part name="Fuselage" i={0} from={[0, 0]} at={[404, 288]} line="M376 198L398 268">
        <Plate face={[[0, 3, 4], [10, 3, -8], [70, 3, -10], [150, 3, -4], [300, 3, 2], [300, 3, 9], [60, 3, 14], [16, 3, 14]]} depth={[0, -5, 0]} />
      </Part>
      <Part name="Nose weights" i={1} from={[-50, 34]} at={[92, 326]} line="M163 265L112 306">
        <Plate face={[[8, 7, 1], [13, 7, -4], [21, 7, -4], [26, 7, 1], [26, 7, 7], [21, 7, 11], [13, 7, 11], [8, 7, 7]]} depth={[0, -3, 0]} />
      </Part>
      <Part name="Stabilizer" i={2} from={[50, 20]} at={[474, 240]} line="M454 194L468 220">
        <Plate face={[[262, -50, 11], [296, -50, 11], [296, 50, 11], [258, 50, 11]]} depth={[0, 0, -2]} />
      </Part>
      <Part name="Fin" i={3} from={[26, -50]} at={[436, 86]} line="M436 114V94">
        <Plate face={[[258, 1, 12], [298, 1, 12], [300, 1, 58], [280, 1, 58]]} depth={[0, -2, 0]} />
      </Part>
      <Part name="Wing" i={4} from={[0, -78]} at={[170, 100]} line="M170 128V108">
        <Plate face={[[74, 0, 17], [134, 0, 17], [124, -136, 37], [84, -136, 37]]} depth={[0, 0, -3]} />
        <Plate face={[[74, 0, 17], [134, 0, 17], [124, 136, 37], [84, 136, 37]]} depth={[0, 0, -3]} />
      </Part>
    </svg>
  )
}
