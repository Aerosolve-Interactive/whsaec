import {
  fin,
  fuselage,
  fuselageTop,
  stabilizer,
  toPath,
  wingGrain,
  wingHalf,
  type View,
} from './geometry'

export interface GliderSkin {
  /** Plate fill. */
  wood: string
  /** Fill for surfaces seen edge-on or in shade. */
  shade: string
  line: string
  grain?: string
  width?: number
}

export const BALSA: GliderSkin = {
  wood: '#d9be8c',
  shade: '#b99c68',
  line: '#0a1628',
  grain: '#a98b56',
  width: 1.6,
}

export const LINE_ON_PAPER: GliderSkin = {
  wood: '#fdfbf6',
  shade: '#ede5d6',
  line: '#0a1628',
  grain: '#cfc4ae',
  width: 1.6,
}

export const LINE_ON_INK: GliderSkin = {
  wood: '#11203a',
  shade: '#0a1628',
  line: '#f7f2e9',
  grain: '#2f4568',
  width: 1.4,
}

/**
 * The glider, drawn back to front so nearer plates cover farther ones.
 * `y` grows away from the viewer, so the +1 wing is painted first.
 */
export default function Glider({
  view,
  skin = BALSA,
  stripes = false,
}: {
  view: View
  skin?: GliderSkin
  /** Decorated wing, for the "make it yours" step. */
  stripes?: boolean
}) {
  const { wood, shade, line, grain, width = 1.6 } = skin
  const plate = { stroke: line, strokeWidth: width, strokeLinejoin: 'round' as const }
  const thick = 3.5

  const wing = (side: 1 | -1) => (
    <g>
      <path d={toPath(wingHalf(side, -thick), view)} fill={shade} {...plate} />
      <path d={toPath(wingHalf(side), view)} fill={wood} {...plate} />
      {grain &&
        wingGrain(side).map((g, i) => (
          <path key={i} d={toPath(g, view, false)} fill="none" stroke={grain} strokeWidth={width * 0.55} />
        ))}
      {stripes &&
        [0.55, 0.68].map((t) => {
          const y = side * t * 215
          const z = 9.5 + t * 215 * Math.tan((8 * Math.PI) / 180)
          return (
            <path
              key={t}
              d={toPath([[92, y, z], [92, y + side * 14, z + 2], [21, y + side * 14, z + 2], [21, y, z]], view)}
              fill="#ff5a26"
              stroke={line}
              strokeWidth={width * 0.7}
            />
          )
        })}
    </g>
  )

  return (
    <g>
      <path d={toPath(stabilizer(-thick), view)} fill={shade} {...plate} />
      <path d={toPath(stabilizer(), view)} fill={wood} {...plate} />
      {wing(1)}
      <path d={toPath(fuselage(4), view)} fill={shade} {...plate} />
      <path d={toPath(fuselage(-4), view)} fill={wood} {...plate} />
      <path d={toPath(fuselageTop(), view)} fill={shade} {...plate} />
      <path d={toPath(fin(0, 2), view)} fill={shade} {...plate} />
      <path d={toPath(fin(0, -2), view)} fill={wood} {...plate} />
      {wing(-1)}
    </g>
  )
}
