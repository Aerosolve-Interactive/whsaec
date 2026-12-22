import Glider, { BALSA } from './Glider'
import PropPlane from './PropPlane'
import Rocket from './Rocket'

const dots = { fill: 'none', stroke: '#3fa9d9', strokeWidth: 2.5, strokeDasharray: '1 10', strokeLinecap: 'round' } as const

const PATHS = {
  rocket: 'M1010 640C1030 520 1052 440 1084 330',
  plane: 'M400 640C480 630 530 604 584 552',
  glide: 'M1420 372C1350 392 1300 412 1236 446',
}

/**
 * Home hero: three kinds of build in the same sky, each on its own flight
 * path. `crop` trims the drawing for the stacked phone and tablet layout.
 */
export default function SkyScene({ className = '', crop = false }: { className?: string; crop?: boolean }) {
  const id = crop ? 'sky-s' : 'sky-l'
  const size = crop ? 25 : 14
  return (
    <svg
      viewBox={crop ? '470 40 770 600' : '0 0 1280 640'}
      preserveAspectRatio="xMidYMax meet"
      className={className}
      role="img"
      aria-label="Drawing of a model rocket climbing, a rubber band powered plane, and a balsa glider, each on a dotted flight path."
      overflow="visible"
    >
      <defs>
        <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width="1500" height="700">
          {Object.values(PATHS).map((d) => (
            <path key={d} className="draw" pathLength={1} d={d} fill="none" stroke="#fff" strokeWidth="14" />
          ))}
        </mask>
      </defs>
      <g mask={`url(#${id})`}>
        {Object.values(PATHS).map((d) => (
          <path key={d} d={d} {...dots} />
        ))}
      </g>

      <Rocket transform="translate(1130 178) rotate(17) scale(1.12)" line="#0a1628" width={2} />
      <PropPlane view={{ azimuth: 22, elevation: 26, pitch: 14, bank: -6, scale: 0.86, origin: [770, 470] }} />
      <Glider view={{ azimuth: 200, elevation: 34, pitch: -9, bank: 6, scale: 0.44, origin: [1160, 480] }} skin={{ ...BALSA, width: 1.4 }} />

      <g className="anno late" fontSize={size} fill="#c3cad5">
        <text x={crop ? 1010 : 1014} y={crop ? 118 : 112} textAnchor="end">Rockets</text>
        <text x="1160" y={crop ? 612 : 590} textAnchor="middle">Gliders</text>
        <text x={crop ? 850 : 880} y={crop ? 626 : 590} textAnchor="middle">Planes</text>
      </g>
    </svg>
  )
}
