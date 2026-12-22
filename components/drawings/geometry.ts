/**
 * One glider, described once as flat plates in 3D, then projected into every
 * drawing on the site (hero, exploded kit, top view, side view). Because all
 * the drawings share this file they can never disagree with each other.
 *
 * Axes: x points out of the nose, y out of one wingtip, z up.
 * Units are arbitrary. The drawings deliberately print no measurements.
 */
export type P3 = [number, number, number]
export type P2 = [number, number]

export interface View {
  /** Turn around the vertical axis, degrees. */
  azimuth?: number
  /** Camera height, degrees. 0 is a side view, 90 is a top view. */
  elevation?: number
  /** Nose-up angle, degrees. */
  pitch?: number
  /** Roll, degrees. */
  bank?: number
  scale?: number
  origin?: P2
}

const rad = (deg: number) => (deg * Math.PI) / 180

export function project([x, y, z]: P3, v: View): P2 {
  const { azimuth = 0, elevation = 0, pitch = 0, bank = 0, scale = 1, origin = [0, 0] } = v
  const b = rad(bank)
  const y1 = y * Math.cos(b) - z * Math.sin(b)
  const z1 = y * Math.sin(b) + z * Math.cos(b)
  const p = rad(pitch)
  const x2 = x * Math.cos(p) - z1 * Math.sin(p)
  const z2 = x * Math.sin(p) + z1 * Math.cos(p)
  const a = rad(azimuth)
  const right = x2 * Math.cos(a) - y1 * Math.sin(a)
  const depth = x2 * Math.sin(a) + y1 * Math.cos(a)
  const e = rad(elevation)
  const up = z2 * Math.cos(e) + depth * Math.sin(e)
  return [round(origin[0] + right * scale), round(origin[1] - up * scale)]
}

const round = (n: number) => Math.round(n * 10) / 10

export function toPath(points: P3[], view: View, close = true): string {
  return (
    points
      .map((pt, i) => {
        const [x, y] = project(pt, view)
        return `${i ? 'L' : 'M'}${x} ${y}`
      })
      .join('') + (close ? 'Z' : '')
  )
}

const range = (from: number, to: number, n: number) =>
  Array.from({ length: n + 1 }, (_, i) => from + ((to - from) * i) / n)

/** Like range(0, 1) but with points packed toward the rounded tip. */
const tipward = (n: number) => range(0, Math.PI / 2, n).map(Math.sin)

export const SPAN = 215
const DIHEDRAL = Math.tan(rad(8))
const WING_Z = 9

const wingLead = (s: number) => 96 - 10 * s ** 2 - 34 * s ** 9
const wingTrail = (s: number) => 18 + 8 * s ** 2 + 22 * s ** 9

/** One half of the wing. `side` is 1 or -1. */
export function wingHalf(side: 1 | -1, lift = 0): P3[] {
  const s = tipward(26)
  const at = (t: number, x: number): P3 => [x, side * t * SPAN, WING_Z + t * SPAN * DIHEDRAL + lift]
  return [
    ...s.map((t) => at(t, wingLead(t))),
    ...s.reverse().map((t) => at(t, wingTrail(t))),
  ]
}

/** Spanwise wood-grain lines on one half of the wing. */
export function wingGrain(side: 1 | -1, lift = 0): P3[][] {
  return [0.2, 0.42, 0.63, 0.82].map((f, i) =>
    range(0.02, [0.9, 0.95, 0.93, 0.88][i], 8).map((t): P3 => [
      wingTrail(t) + (wingLead(t) - wingTrail(t)) * f,
      side * t * SPAN,
      WING_Z + t * SPAN * DIHEDRAL + lift,
    ]),
  )
}

export const wingTip = (side: 1 | -1, lift = 0): P3 => [58, side * SPAN, WING_Z + SPAN * DIHEDRAL + lift]

/** Fuselage profile in the x/z plane, with the launch hook cut in the belly. */
export function fuselage(y = 0): P3[] {
  const profile: P2[] = [
    [-250, 1], [-250, 7], [-60, 9], [20, 9], [100, 9], [160, 10],
    [186, 8], [197, 3], [200, -3], [196, -10], [184, -14], [166, -14],
    [150, -12], [146, -5], [140, -5], [142, -12], [60, -10], [-60, -4],
  ]
  return profile.map(([x, z]): P3 => [x, y, z])
}

/** Top edge of the fuselage stick, which is what a top view shows. */
export function fuselageTop(): P3[] {
  const edge: P2[] = [[-250, 7], [-60, 9], [100, 9], [160, 10], [186, 8], [200, -3]]
  return [
    ...edge.map(([x, z]): P3 => [x, -4, z]),
    ...edge.reverse().map(([x, z]): P3 => [x, 4, z]),
  ]
}

const STAB = 82
const stabLead = (s: number) => -188 - 10 * s ** 2 - 14 * s ** 8
const stabTrail = (s: number) => -242 + 4 * s ** 2 + 8 * s ** 8

export function stabilizer(lift = 0): P3[] {
  const half = tipward(18)
  const s = [...half.slice(1).reverse().map((t) => -t), ...half]
  const abs = Math.abs
  return [
    ...s.map((t): P3 => [stabLead(abs(t)), t * STAB, 7 + lift]),
    ...s.reverse().map((t): P3 => [stabTrail(abs(t)), t * STAB, 7 + lift]),
  ]
}

export function fin(lift = 0, y = 0): P3[] {
  const profile: P2[] = [
    [-192, 7], [-199, 24], [-208, 44], [-216, 58], [-224, 66], [-236, 68],
    [-246, 64], [-249, 52], [-248, 30], [-246, 7],
  ]
  return profile.map(([x, z]): P3 => [x, y, z + lift])
}

/** Where the finished glider should balance. */
export const CG: P3 = [66, 0, 0]
