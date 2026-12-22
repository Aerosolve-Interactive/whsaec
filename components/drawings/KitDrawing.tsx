import { BALSA, type GliderSkin } from './Glider'
import {
  fin,
  fuselage,
  fuselageTop,
  project,
  stabilizer,
  toPath,
  wingGrain,
  wingHalf,
  type P3,
  type View,
} from './geometry'

const VIEW: View = { azimuth: 24, elevation: 32, scale: 1.45, origin: [440, 372] }
const at = (p: P3) => project(p, VIEW)

export const KIT_PARTS = ['Wing', 'Fuselage', 'Stabilizer', 'Fin', 'Nose weight', 'Launcher'] as const

/**
 * The glider kit pulled apart along its assembly lines, numbered to match
 * KIT_PARTS.
 */
export default function KitDrawing({
  className = '',
  skin = BALSA,
  numbers = true,
}: {
  className?: string
  skin?: GliderSkin
  numbers?: boolean
}) {
  const { wood, shade, line, grain, width = 1.6 } = skin
  const plate = { stroke: line, strokeWidth: width, strokeLinejoin: 'round' as const }
  const WING_UP = 92
  const STAB_UP = 34
  const FIN_UP = 104

  const guides: [P3, P3][] = [
    [[96, 0, 9], [96, 0, 9 + WING_UP]],
    [[18, 0, 9], [18, 0, 9 + WING_UP]],
    [[-190, 0, 7], [-190, 0, 7 + FIN_UP]],
    [[-245, 0, 7], [-245, 0, 7 + FIN_UP]],
    [[186, 0, -4], [246, 0, -4]],
  ]

  const weight = at([252, 0, -4])
  const hook = at([143, 0, -12])
  const stick: [number, number] = [610, 556]

  const badges: [number, [number, number]][] = [
    [1, at([58, 118, 26 + WING_UP])],
    [2, at([-70, -4, 2])],
    [3, at([-215, -52, 7 + STAB_UP])],
    [4, at([-224, 0, 34 + FIN_UP])],
    [5, [weight[0] + 40, weight[1]]],
    [6, [stick[0] + 44, stick[1] + 20]],
  ]

  return (
    <svg
      viewBox="0 0 900 660"
      className={className}
      role="img"
      aria-label="Exploded drawing of the glider kit: wing, fuselage, stabilizer, fin, nose weight and rubber band launcher, separated along dashed assembly lines."
    >
      {guides.map(([a, b], i) => {
        const [x1, y1] = at(a)
        const [x2, y2] = at(b)
        return (
          <path key={i} d={`M${x1} ${y1}L${x2} ${y2}`} stroke={line} strokeWidth="1.2" strokeDasharray="7 5" opacity="0.6" />
        )
      })}

      {/* Fuselage */}
      <path d={toPath(fuselage(4), VIEW)} fill={shade} {...plate} />
      <path d={toPath(fuselage(-4), VIEW)} fill={wood} {...plate} />
      <path d={toPath(fuselageTop(), VIEW)} fill={shade} {...plate} />

      {/* Stabilizer, then fin above it */}
      <path d={toPath(stabilizer(STAB_UP - 3.5), VIEW)} fill={shade} {...plate} />
      <path d={toPath(stabilizer(STAB_UP), VIEW)} fill={wood} {...plate} />
      <path d={toPath(fin(FIN_UP, 2), VIEW)} fill={shade} {...plate} />
      <path d={toPath(fin(FIN_UP, -2), VIEW)} fill={wood} {...plate} />

      {/* Wing */}
      {([1, -1] as const).map((side) => (
        <g key={side}>
          <path d={toPath(wingHalf(side, WING_UP - 3.5), VIEW)} fill={shade} {...plate} />
          <path d={toPath(wingHalf(side, WING_UP), VIEW)} fill={wood} {...plate} />
          {grain &&
            wingGrain(side, WING_UP).map((g, i) => (
              <path key={i} d={toPath(g, VIEW, false)} fill="none" stroke={grain} strokeWidth="0.9" />
            ))}
        </g>
      ))}

      {/* Nose weight */}
      <circle cx={weight[0]} cy={weight[1]} r="13" fill={line} />
      <circle cx={weight[0]} cy={weight[1]} r="5" fill="none" stroke={wood} strokeWidth="1.4" />

      {/* Launcher: dowel with a rubber band that reaches for the hook */}
      <path
        d={`M${stick[0]} ${stick[1] - 66}C${stick[0] - 14} ${stick[1] - 130} ${hook[0] - 16} ${hook[1] + 120} ${hook[0]} ${hook[1] + 40}C${hook[0] + 14} ${hook[1] + 120} ${stick[0] + 16} ${stick[1] - 130} ${stick[0]} ${stick[1] - 66}`}
        fill="none"
        stroke="#ff5a26"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <rect x={stick[0] - 8} y={stick[1] - 72} width="16" height="150" rx="6" fill={wood} {...plate} />
      <path d={`M${stick[0] - 8} ${stick[1] - 60}h16M${stick[0] - 8} ${stick[1] - 53}h16`} stroke={line} strokeWidth="1.4" />

      {numbers &&
        badges.map(([n, [x, y]]) => (
          <g key={n}>
            <circle cx={x} cy={y} r="17" fill="#fdfbf6" stroke={line} strokeWidth="1.6" />
            <text
              className="anno"
              x={x}
              y={y + 6}
              textAnchor="middle"
              fontSize="17"
              fontWeight="600"
              fill="#0a1628"
              style={{ letterSpacing: 0 }}
            >
              {n}
            </text>
          </g>
        ))}
    </svg>
  )
}
