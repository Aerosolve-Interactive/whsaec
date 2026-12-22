import Glider, { BALSA, LINE_ON_PAPER } from './Glider'
import PropPlane from './PropPlane'
import Rocket from './Rocket'

const PATH = 'M14 262C120 250 210 40 410 44C560 48 610 150 806 176C960 196 1080 226 1190 262'

/** Learn, build and give as one flight, seen from the side. The three nodes sit on thirds. */
export default function FlightProfile({ className = '' }: { className?: string }) {
  const nodes: [number, number, number, string][] = [
    [14, 262, 0, 'Learn'],
    [410, 44, 1, 'Build'],
    [806, 176, 2, 'Give'],
  ]
  return (
    <svg viewBox="0 0 1200 300" className={className} aria-hidden="true" overflow="visible">
      <defs>
        <mask id="profile-path" maskUnits="userSpaceOnUse" x="-20" y="-40" width="1260" height="380">
          <path className="draw" pathLength={1} d={PATH} fill="none" stroke="#fff" strokeWidth="16" />
        </mask>
      </defs>

      {/* Ground, ticked like a scale */}
      <path d="M0 282H1200" stroke="#0a1628" strokeWidth="1.5" />
      <path
        d={Array.from({ length: 61 }, (_, i) => `M${i * 20} 282v${i % 5 === 0 ? 12 : 6}`).join('')}
        stroke="#0a1628"
        strokeWidth="1"
      />

      {nodes.slice(1).map(([x, y]) => (
        <path key={x} d={`M${x} ${y + 12}V282`} stroke="#0a1628" strokeWidth="1" strokeDasharray="5 5" opacity="0.45" />
      ))}

      <g mask="url(#profile-path)">
        <path d={PATH} fill="none" stroke="#3fa9d9" strokeWidth="3" strokeDasharray="1 9" strokeLinecap="round" />
      </g>

      <Rocket transform="translate(196 132) rotate(48) scale(.3)" width={3.4} />
      <PropPlane view={{ azimuth: 14, elevation: 20, pitch: -17, scale: 0.28, origin: [622, 114] }} skin={{ ...LINE_ON_PAPER, grain: undefined, width: 1.1 }} />
      <Glider view={{ azimuth: 14, elevation: 20, pitch: -11, scale: 0.26, origin: [1010, 204] }} skin={{ ...BALSA, grain: undefined, width: 1.1 }} />

      {nodes.map(([x, y, , label]) => (
        <g key={label}>
          <circle cx={x} cy={y} r="8" fill="#f7f2e9" stroke="#0a1628" strokeWidth="2.5" />
          <text className="anno" x={x + (x < 50 ? 0 : 18)} y={y - (x < 50 ? 22 : 14)} fontSize="13" fill="#3a4659">
            {label}
          </text>
        </g>
      ))}
    </svg>
  )
}
