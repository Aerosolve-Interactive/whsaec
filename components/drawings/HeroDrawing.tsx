import Glider, { BALSA } from './Glider'
import { CG, project, wingTip, type P3, type View } from './geometry'

const VIEW: View = {
  azimuth: 25,
  elevation: 36,
  pitch: 13,
  bank: -4,
  scale: 1.72,
  origin: [560, 316],
}

const at = (p: P3) => project(p, VIEW)

/**
 * Home page signature drawing: a catapult glider on the climb, with the flight
 * path it has flown (dotted) and the glide still ahead of it.
 */
export default function HeroDrawing({ className = '' }: { className?: string }) {
  const tail = at([-250, 0, 4])
  const nose = at([200, 0, -3])
  const cg = at([CG[0], -5, 0])

  // [part, point on the part, elbow, text anchor]
  const labels: [string, [number, number], [number, number], 'start' | 'end'][] = [
    ['Wing', at(wingTip(1)), [520, 22], 'start'],
    ['Fin', at([-224, 0, 66]), [120, 300], 'end'],
    ['Stabilizer', at([-215, -78, 7]), [330, 588], 'start'],
    ['Launch hook', at([143, -4, -10]), [850, 330], 'start'],
    ['Nose weight', at([188, -4, -6]), [846, 236], 'start'],
  ]

  return (
    <svg
      viewBox="0 0 1000 620"
      className={className}
      role="img"
      aria-label="Technical drawing of a balsa catapult glider climbing along a dotted flight path, with its wing, fin, stabilizer, launch hook, nose weight and center of gravity labeled."
      overflow="visible"
    >
      <defs>
        <mask id="hero-path" maskUnits="userSpaceOnUse" x="-500" y="-200" width="1800" height="1000">
          <path
            className="draw"
            pathLength={1}
            d={`M-420 640C-260 640 -40 610 ${tail[0]} ${tail[1]}`}
            fill="none"
            stroke="#fff"
            strokeWidth="14"
          />
        </mask>
      </defs>

      {/* Flown path */}
      <g mask="url(#hero-path)">
        <path
          d={`M-420 640C-260 640 -40 610 ${tail[0]} ${tail[1]}`}
          fill="none"
          stroke="#3fa9d9"
          strokeWidth="2.5"
          strokeDasharray="1 10"
          strokeLinecap="round"
        />
      </g>

      {/* Path ahead: over the top, then the long flat glide */}
      <path
        className="late"
        d={`M${nose[0]} ${nose[1]}C${nose[0] + 70} ${nose[1] - 46} 1090 60 1180 92S1330 170 1420 196`}
        fill="none"
        stroke="#3fa9d9"
        strokeOpacity="0.6"
        strokeWidth="2.5"
        strokeDasharray="1 10"
        strokeLinecap="round"
      />

      <Glider view={VIEW} skin={{ ...BALSA, width: 2 }} />

      {/* Center of gravity mark */}
      <g transform={`translate(${cg[0]} ${cg[1]})`}>
        <circle r="13" fill="#f7f2e9" stroke="#0a1628" strokeWidth="2" />
        <path d="M0 0V-13A13 13 0 0 1 13 0ZM0 0V13A13 13 0 0 1 -13 0Z" fill="#0a1628" />
      </g>

      {/* Callouts. The small-screen set is fewer labels at a readable size. */}
      <g className="hidden md:block" fill="none" stroke="#93a0b3" strokeWidth="1.2">
        {labels.map(([name, p, [ex, ey], anchor]) => (
          <g key={name}>
            <path d={`M${p[0]} ${p[1]}L${ex} ${ey}H${ex + (anchor === 'start' ? 22 : -22)}`} />
            <circle cx={p[0]} cy={p[1]} r="3.2" fill="#3fa9d9" stroke="none" />
            <text
              className="anno"
              x={ex + (anchor === 'start' ? 30 : -30)}
              y={ey + 4.5}
              textAnchor={anchor}
              fontSize="16.5"
              fill="#f7f2e9"
              stroke="none"
            >
              {name}
            </text>
          </g>
        ))}
        <path d={`M${cg[0]} ${cg[1] + 15}V505H${cg[0] + 22}`} />
        <text className="anno" x={cg[0] + 30} y="510" fontSize="16.5" fill="#f7f2e9" stroke="none">
          Center of gravity
        </text>
      </g>
      <g className="md:hidden" fill="none" stroke="#93a0b3" strokeWidth="2.4">
        <path d={`M${cg[0]} ${cg[1] + 15}V520`} />
        <text className="anno" x={cg[0]} y="562" fontSize="33" fill="#f7f2e9" stroke="none" textAnchor="middle">
          Center of gravity
        </text>
      </g>
    </svg>
  )
}
