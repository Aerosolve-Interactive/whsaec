/** One glide across the homepage opening. Runs once, wide screens only, and not at all with reduced motion. */
// Starts far to the left so that it still reaches the edge of a very wide window.
const ARC = 'M-900 728 C -620 728 -230 724 -30 700 C 180 675 330 86 640 66 C 900 50 1020 330 1160 520 C 1210 588 1262 624 1330 622'

export default function FlightArc() {
  return (
    <svg
      viewBox="0 0 1440 740"
      className="flight-arc pointer-events-none absolute inset-y-0 right-0 hidden h-full w-auto max-w-none overflow-visible motion-safe:md:block"
      fill="none"
      aria-hidden="true"
    >
      <path d={ARC} pathLength={1} stroke="#fff" strokeWidth={2.5} />
      <path className="flight-mark" d="M16 0 -11 -10 -5 0 -11 10Z" fill="#fff" style={{ offsetPath: `path('${ARC}')` }} />
    </svg>
  )
}
