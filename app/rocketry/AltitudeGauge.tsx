/** A scale from the ground to 800 feet that fills as you scroll. */
export default function AltitudeGauge({ className = '' }: { className?: string }) {
  return (
    <div className={`gauge w-16 font-sans text-sm font-semibold tabular-nums tracking-normal [font-stretch:100%] ${className}`} aria-hidden="true">
      <span className="gauge-fill" />
      {[800, 600, 400, 200, 0].map((feet) => (
        <span key={feet} className={`gauge-tick ${feet % 400 ? 'max-md:invisible' : ''}`}>{feet}</span>
      ))}
    </div>
  )
}
