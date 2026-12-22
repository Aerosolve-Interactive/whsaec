import Glider, { LINE_ON_PAPER, type GliderSkin } from './Glider'
import { project, toPath, type P3, type View } from './geometry'

const arc = (n: number) => Array.from({ length: n }, (_, i) => (i / n) * Math.PI * 2)

/** Rubber band powered plane: the club airframe with a propeller and a wound motor. */
export default function PropPlane({ view, skin = LINE_ON_PAPER }: { view: View; skin?: GliderSkin }) {
  const { line, wood, width = 1.6 } = skin
  const X = 214
  const blade = (side: 1 | -1): P3[] =>
    arc(28).map((a): P3 => [X + side * 12 * Math.sin(a), side * (36 + 32 * Math.cos(a)) * 0.55 - 11 * Math.sin(a) * 0.84, side * (36 + 32 * Math.cos(a)) * 0.84 + 11 * Math.sin(a) * 0.55])
  const disc = arc(48).map((a): P3 => [X, 70 * Math.cos(a), 70 * Math.sin(a)])
  const motor = (phase: number): P3[] =>
    Array.from({ length: 61 }, (_, i): P3 => [196 - i * 5, 0, -24 + 4 * Math.sin(i * 0.9 + phase)])
  const hub = project([X, 0, 0], view)
  const r = 6 * (view.scale ?? 1)

  return (
    <g strokeLinejoin="round">
      <path d={toPath([[196, 0, -6], [196, 0, -28]], view, false)} stroke={line} strokeWidth={width * 1.6} />
      <path d={toPath([[-104, 0, 0], [-104, 0, -28]], view, false)} stroke={line} strokeWidth={width * 1.6} />
      {[0, Math.PI].map((p) => (
        <path key={p} d={toPath(motor(p), view, false)} fill="none" stroke="#ff5a26" strokeWidth={width * 1.3} />
      ))}
      <Glider view={view} skin={skin} />
      <path d={toPath(disc, view)} fill="none" stroke={line} strokeWidth={width * 0.6} strokeDasharray="4 5" opacity="0.5" />
      {([1, -1] as const).map((side) => (
        <path key={side} d={toPath(blade(side), view)} fill={wood} stroke={line} strokeWidth={width} />
      ))}
      <circle cx={hub[0]} cy={hub[1]} r={r} fill={line} />
    </g>
  )
}
