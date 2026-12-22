'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Balance a glider and throw it. The path is worked out from lift, drag and
 * gravity (the standard long-period glide equations), not a drawn curve: nose
 * weight sets how much lift the wing is trimmed for. Too little and the glider
 * climbs, stalls and sinks. Too much and it dives. Near the middle it glides.
 *
 * Renders two siblings, the airspace and the controls, so the page can place
 * them separately.
 */

type Landing = { id: number; x: number; weight: number }

const verdict = (w: number) =>
  w < 0.38
    ? 'Too light. It stalls and drops. Add weight.'
    : w > 0.62
      ? 'Too heavy. It dives. Take some off.'
      : 'Balanced. It glides the whole way.'

function Glider({ weight, className = '' }: { weight: number; className?: string }) {
  return (
    <svg viewBox="0 0 200 84" className={className} aria-hidden="true">
      <path d="M92 40 74 6h26l34 34Z" fill="#d6effc" />
      <path d="M22 41 12 26h12l16 15Z" fill="#d6effc" />
      <path d="M18 41 4 14h16l20 27Z" fill="#fff" />
      <path d="M8 39h178a4 4 0 0 1 0 6H8Z" fill="#101418" />
      <path d="M88 44h48L98 80H62Z" fill="#fff" />
      <path d="M20 44h20L24 58H8Z" fill="#fff" />
      <circle cx="184" cy="42" r={4 + weight * 9} fill="#101418" />
    </svg>
  )
}

export default function FlightTest({ skyClass = '', controlsClass = '' }: { skyClass?: string; controlsClass?: string }) {
  const [weight, setWeight] = useState(0.1)
  const [message, setMessage] = useState('')
  const [flying, setFlying] = useState(false)
  const [landings, setLandings] = useState<Landing[]>([])
  const sky = useRef<HTMLDivElement>(null)
  const craft = useRef<HTMLDivElement>(null)
  const frame = useRef(0)

  const place = (x: number, y: number, pitch: number) => {
    if (!craft.current) return
    craft.current.style.transform = `translate(${x}px, ${-y}px) rotate(${-pitch}rad)`
    craft.current.style.visibility = 'visible'
  }

  const fly = useCallback((w: number) => {
    const box = sky.current
    if (!box) return
    cancelAnimationFrame(frame.current)

    // Everything scales from the width of the airspace, so a phone and a
    // monitor get the same flight.
    const W = box.clientWidth
    const startX = W * 0.07
    const startY = box.clientHeight * 0.8
    const launch = (W * 0.75) / (W > 700 ? 3.4 : 2.3)
    const gravity = (Math.SQRT2 * Math.PI * launch ** 2 * 1.05) / W
    const k = gravity / launch ** 2
    const lift = w < 0.5 ? 4 ** (1 - 2 * w) : 0.18 ** (2 * w - 1)
    const drag = (startY / (W * 0.75)) * (0.4 + 0.6 * lift ** 2)

    let x = startX
    let y = startY
    let speed = launch
    let climb = 0.04
    const dt = 1 / 120
    const step = () => {
      const wing = speed < launch / 2 ? lift / 4 : lift // stalled below half speed
      speed += (-k * drag * speed ** 2 - gravity * Math.sin(climb)) * dt
      climb += (k * wing * speed - (gravity * Math.cos(climb)) / speed) * dt
      speed = Math.max(speed, launch * 0.12)
      x += speed * Math.cos(climb) * dt
      y += speed * Math.sin(climb) * dt
    }
    const land = () => {
      place(x, 0, 0)
      setLandings((all) => [...all.slice(-3), { id: (all.at(-1)?.id ?? 0) + 1, x: x / W, weight: w }])
      setMessage(verdict(w))
      setFlying(false)
    }

    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      while (y > 0) step()
      land()
      return
    }

    setFlying(true)
    setMessage('')
    let last = performance.now()
    let owed = 0
    const tick = (now: number) => {
      owed += Math.min((now - last) / 1000, 0.05)
      last = now
      while (owed >= dt && y > 0) {
        step()
        owed -= dt
      }
      if (y <= 0) return land()
      place(x, y, climb + 0.06)
      frame.current = requestAnimationFrame(tick)
    }
    frame.current = requestAnimationFrame(tick)
  }, [])

  // One throw on arrival, badly balanced on purpose.
  useEffect(() => {
    if (sky.current) place(sky.current.clientWidth * 0.07, sky.current.clientHeight * 0.8, 0)
    const first = setTimeout(() => fly(0.1), 700)
    return () => {
      clearTimeout(first)
      cancelAnimationFrame(frame.current)
    }
  }, [fly])

  const size = 'w-[clamp(6rem,14vw,13rem)]'

  return (
    <>
      <div ref={sky} className={`relative border-b-[3px] border-ink ${skyClass}`} aria-hidden="true">
        {(flying ? landings : landings.slice(0, -1)).map((l) => (
          <div key={l.id} className="absolute bottom-0 left-0 opacity-35" style={{ transform: `translateX(${l.x * 100}%)`, width: '100%' }}>
            <Glider weight={l.weight} className={`${size} -translate-x-1/2`} />
          </div>
        ))}
        <div ref={craft} className="invisible absolute bottom-0 left-0 z-10 will-change-transform">
          <Glider weight={weight} className={`${size} -translate-x-1/2`} />
        </div>
      </div>

      <form
        className={controlsClass}
        onSubmit={(e) => {
          e.preventDefault()
          fly(weight)
        }}
      >
        <div className="flex items-end gap-5">
          <div className="flex-1">
            <label htmlFor="weight" className="font-semibold">Weight on the nose</label>
            <input
              id="weight"
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={weight}
              onChange={(e) => setWeight(Number(e.target.value))}
              aria-valuetext={`${Math.round(weight * 100)} percent`}
              className="weight block"
            />
          </div>
          <button type="submit" disabled={flying} className="btn border-2! border-ink! hover:bg-white disabled:opacity-100!">
            Throw it
          </button>
        </div>
        <p role="status" className="mt-2 min-h-7 text-lg leading-snug">
          {message || (flying ? '' : 'Move the weight, then throw.')}
        </p>
      </form>
    </>
  )
}
