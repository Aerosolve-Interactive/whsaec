/** Model rocket, nose up, centered on 0,0 and about 285 units tall. */
export default function Rocket({
  transform,
  line = '#0a1628',
  width = 2,
}: {
  transform?: string
  line?: string
  width?: number
}) {
  const plate = { stroke: line, strokeWidth: width, strokeLinejoin: 'round' as const }
  return (
    <g transform={transform}>
      <rect x="-9" y="108" width="18" height="13" fill="#596374" {...plate} />
      <path d="M-19 56L-54 104V136L-19 112Z" fill="#ff5a26" {...plate} />
      <path d="M19 56L54 104V136L19 112Z" fill="#ec4713" {...plate} />
      <rect x="-19" y="-88" width="38" height="200" fill="#fdfbf6" {...plate} />
      <path d="M7 -87H18V111H7Z" fill="#ede5d6" />
      <path d="M-19 -26H19M-19 -18H19" stroke={line} strokeWidth={width * 0.7} />
      <path d="M-19 -88C-19 -122 -8 -146 0 -152C8 -146 19 -122 19 -88Z" fill="#d9be8c" {...plate} />
      <path d="M8 -89C8 -118 4 -138 0 -150C8 -144 18 -122 18 -89Z" fill="#b99c68" />
      <path d="M-3 60H3V128L0 134L-3 128Z" fill="#ff5a26" {...plate} />
      <rect x="-25" y="6" width="6" height="30" fill="#d9be8c" {...plate} />
    </g>
  )
}
