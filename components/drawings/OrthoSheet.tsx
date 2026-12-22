import Glider, { LINE_ON_PAPER } from './Glider'
import { CG } from './geometry'

/**
 * Orthographic sheet: top view with the side view projected below it, the way
 * a builder would draw it. Dimensions are lettered, not measured.
 */
export default function OrthoSheet({ className = '' }: { className?: string }) {
  const X = 356
  const TOP = 262
  const SIDE = 590
  const S = 1.08
  const px = (x: number) => X + x * S
  const wing = 215 * S
  const text = { className: 'anno', fontSize: 13, fill: '#3a4659' } as const
  const dim = { stroke: '#13607f', strokeWidth: 1.2, fill: 'none' } as const

  return (
    <svg
      viewBox="0 0 700 690"
      className={className}
      role="img"
      aria-label="Drawing sheet showing the glider from the top and from the side, with wingspan, length and center of gravity marked."
    >
      {/* Projection lines between the two views */}
      {[-250, 18, 96, 200].map((x) => (
        <path key={x} d={`M${px(x)} ${TOP + 40}V${SIDE - 8}`} stroke="#0a1628" strokeWidth="0.9" strokeDasharray="3 6" opacity="0.35" />
      ))}

      <Glider view={{ elevation: 90, scale: S, origin: [X, TOP] }} skin={LINE_ON_PAPER} />
      <Glider view={{ elevation: 0, scale: S, origin: [X, SIDE] }} skin={LINE_ON_PAPER} />

      {/* Centerline */}
      <path d={`M${px(-280)} ${TOP}H${px(232)}`} stroke="#13607f" strokeWidth="1" strokeDasharray="16 5 3 5" />
      <text {...text} x={px(238)} y={TOP + 4}>C/L</text>

      {/* Span */}
      <path {...dim} d={`M${px(150)} ${TOP - wing}V${TOP + wing}M${px(143)} ${TOP - wing}h14M${px(143)} ${TOP + wing}h14`} />
      <path d={`M${px(84)} ${TOP - wing}H${px(138)}M${px(84)} ${TOP + wing}H${px(138)}`} stroke="#0a1628" strokeWidth="0.8" opacity="0.4" />
      <text {...text} x={px(150) + 12} y={TOP - 90}>A  Wingspan</text>

      {/* Length */}
      <path {...dim} d={`M${px(-250)} 656H${px(200)}M${px(-250)} 649v14M${px(200)} 649v14`} />
      <text {...text} x={px(-25)} y="680" textAnchor="middle">B  Length</text>

      {/* Balance point, on both views */}
      {[TOP, SIDE].map((y) => (
        <g key={y} transform={`translate(${px(CG[0])} ${y})`}>
          <circle r="9" fill="#fdfbf6" stroke="#0a1628" strokeWidth="1.6" />
          <path d="M0 0V-9A9 9 0 0 1 9 0ZM0 0V9A9 9 0 0 1 -9 0Z" fill="#ff5a26" stroke="#0a1628" strokeWidth="1" />
        </g>
      ))}
      <path d={`M${px(CG[0])} ${SIDE + 11}v26h16`} {...dim} />
      <text {...text} x={px(CG[0]) + 22} y={SIDE + 41}>C  Balance point</text>

      <text {...text} x="24" y="34">Top</text>
      <text {...text} x="24" y={SIDE - 92}>Side</text>
    </svg>
  )
}
