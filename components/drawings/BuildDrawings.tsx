import Glider, { BALSA } from './Glider'
import PropPlane from './PropPlane'
import Rocket from './Rocket'

/** One drawing per kind of build, all on the same 640 x 440 sheet. */
const sheet = { viewBox: '0 0 640 440', className: 'h-full w-full', role: 'img' } as const
const INK = '#0a1628'
const note = { className: 'anno', fontSize: 15, fill: '#3a4659' } as const

export function GliderSheet() {
  return (
    <svg {...sheet} aria-label="Drawing of a balsa glider.">
      <path d="M-10 420C60 410 110 372 160 330" fill="none" stroke="#13607f" strokeWidth="3" strokeDasharray="1 10" strokeLinecap="round" />
      <Glider view={{ azimuth: 24, elevation: 36, pitch: 12, bank: -4, scale: 1.12, origin: [326, 222] }} skin={BALSA} />
    </svg>
  )
}

export function PropPlaneSheet() {
  return (
    <svg {...sheet} aria-label="Drawing of a rubber band powered plane with a propeller and a wound rubber motor under the fuselage.">
      <PropPlane view={{ azimuth: 26, elevation: 24, pitch: 6, scale: 1.06, origin: [310, 226] }} />
      <path d="M262 283V372H284" fill="none" stroke={INK} strokeWidth="1.2" />
      <text {...note} x="292" y="377">Rubber band motor</text>
    </svg>
  )
}

export function RocketSheet() {
  return (
    <svg {...sheet} aria-label="Drawing of a model rocket with its nose cone, body tube, fins and motor labeled.">
      <path d="M320 20V426" stroke="#13607f" strokeWidth="1.2" strokeDasharray="14 5 3 5" />
      <Rocket transform="translate(320 226) scale(1.24)" />
      <g fill="none" stroke={INK} strokeWidth="1.2">
        <path d="M334 72H424" />
        <path d="M344 180H424" />
        <path d="M384 368H424" />
        <path d="M309 370H214" />
      </g>
      <text {...note} x="434" y="77">Nose cone</text>
      <text {...note} x="434" y="185">Body tube</text>
      <text {...note} x="434" y="373">Fins</text>
      <text {...note} x="204" y="375" textAnchor="end">Motor</text>
    </svg>
  )
}

export function TrussSheet() {
  const bottom = [0, 1, 2, 3, 4].map((i) => [80 + i * 120, 310])
  const top = [0, 1, 2, 3].map((i) => [140 + i * 120, 190])
  const members = [
    ...top.flatMap((t, i) => [[bottom[i], t], [t, bottom[i + 1]]]),
    ...bottom.slice(1).map((b, i) => [bottom[i], b]),
    ...top.slice(1).map((t, i) => [top[i], t]),
  ]
  const d = members.map(([a, b]) => `M${a[0]} ${a[1]}L${b[0]} ${b[1]}`).join('')
  return (
    <svg {...sheet} aria-label="Drawing of a balsa truss resting on two supports with a load pressing down on the middle.">
      <path d="M80 322L58 360H102ZM560 322L538 360H582Z" fill="none" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M30 361H130M510 361H610" stroke={INK} strokeWidth="2" />
      <path d={d} stroke={INK} strokeWidth="17" strokeLinecap="round" />
      <path d={d} stroke="#d9be8c" strokeWidth="13" strokeLinecap="round" />
      {[...bottom, ...top].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="13" fill="#fdfbf6" stroke={INK} strokeWidth="2" />
      ))}
      <path d="M320 74V166M308 148L320 168L332 148" fill="none" stroke="#ec4713" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <text {...note} x="342" y="92">Load</text>
    </svg>
  )
}

export function KitBoxSheet() {
  const plate = { stroke: INK, strokeWidth: 2, strokeLinejoin: 'round' as const }
  return (
    <svg {...sheet} aria-label="Drawing of an open box packed with a finished plane and a model rocket, ready to hand over.">
      <path d="M130 230L320 162L510 230L320 304Z" fill="#a98b56" {...plate} />
      <Rocket transform="translate(396 146) rotate(16) scale(.8)" />
      <Glider view={{ azimuth: 38, elevation: 34, pitch: 34, scale: 0.6, origin: [262, 164] }} skin={{ ...BALSA, wood: '#fdfbf6', shade: '#ede5d6', grain: '#cfc4ae', width: 1.6 }} />
      <path d="M130 230L320 304V416L130 338Z" fill="#d9be8c" {...plate} />
      <path d="M510 230L320 304V416L510 338Z" fill="#c5a870" {...plate} />
      <path d="M130 230L320 304L284 344L92 266Z" fill="#ecdfc4" {...plate} />
      <path d="M510 230L320 304L356 344L548 266Z" fill="#e3d2ae" {...plate} />
    </svg>
  )
}
