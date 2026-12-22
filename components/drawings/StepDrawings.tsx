import Glider, { BALSA } from './Glider'

const box = { viewBox: '0 0 260 160', className: 'w-full', 'aria-hidden': true } as const
const plate = { stroke: '#0a1628', strokeWidth: 1.6, strokeLinejoin: 'round' as const }

/** Wing seen from the front, as you slide the parts together. */
export function AssembleStep() {
  return (
    <svg {...box}>
      <path d="M20 100L130 114L240 100V105L130 119L20 105Z" fill="#d9be8c" {...plate} />
      <rect x="121" y="102" width="18" height="34" rx="2" fill="#b99c68" {...plate} />
      <path d="M30 46L122 58V64L30 52ZM230 46L138 58V64L230 52Z" fill="#d9be8c" {...plate} />
      <path d="M130 18V96M124 88l6 8 6-8" fill="none" stroke="#13607f" strokeWidth="1.8" />
      <path d="M76 62V102M184 62V102" stroke="#0a1628" strokeWidth="1.1" strokeDasharray="5 4" opacity="0.6" />
    </svg>
  )
}

/** Fin against its centerline. The ghost fin shows the common mistake. */
export function FinStep() {
  return (
    <svg {...box}>
      <path d="M40 118H220V124H40Z" fill="#d9be8c" {...plate} />
      <rect x="120" y="112" width="20" height="26" rx="2" fill="#b99c68" {...plate} />
      <path d="M126 112L146 40L153 42L134 112Z" fill="none" stroke="#0a1628" strokeWidth="1.2" strokeDasharray="4 4" opacity="0.55" />
      <path d="M126 112V38h8V112Z" fill="#d9be8c" {...plate} />
      <path d="M130 14V150" stroke="#13607f" strokeWidth="1.4" strokeDasharray="14 4 3 4" />
      <path d="M130 112H146V96" fill="none" stroke="#13607f" strokeWidth="1.4" />
    </svg>
  )
}

export function CustomizeStep() {
  return (
    <svg {...box}>
      <Glider view={{ azimuth: 24, elevation: 40, pitch: 6, scale: 0.42, origin: [136, 88] }} skin={{ ...BALSA, width: 1.3 }} stripes />
    </svg>
  )
}

export function FlyStep() {
  return (
    <svg {...box}>
      <path d="M10 140H250" stroke="#0a1628" strokeWidth="1.5" />
      <path d="M22 134C60 118 74 34 128 34C178 34 196 96 246 128" fill="none" stroke="#13607f" strokeWidth="2.4" strokeDasharray="1 7" strokeLinecap="round" />
      <Glider view={{ azimuth: 18, elevation: 24, pitch: -20, scale: 0.2, origin: [166, 52] }} skin={{ ...BALSA, grain: undefined, width: 1 }} />
    </svg>
  )
}
