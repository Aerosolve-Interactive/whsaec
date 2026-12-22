'use client'

import { Check } from 'lucide-react'
import DonateButton from '@/components/site/DonateButton'
import { choosePath, paths, usePath } from './paths'

export default function ContactGuide() {
  const active = usePath()

  return (
    <div>
      <fieldset>
        <legend className="title-lg">Who are you?</legend>
        <div className="relative isolate mt-4 rounded border border-[#7a848c] p-1">
          <span
            aria-hidden="true"
            className="audience-mark absolute inset-x-1 top-1 -z-1 h-12 rounded-xs bg-sky-field"
            style={{ transform: `translateY(${active * 100}%)` }}
          />
          {paths.map((p, i) => (
            <label
              key={p.id}
              className="flex h-12 cursor-pointer items-center justify-between rounded-xs px-4 text-lg has-checked:font-semibold has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-sky"
            >
              <input
                type="radio"
                name="visitor"
                value={p.id}
                checked={active === i}
                onChange={() => choosePath(p.id)}
                className="sr-only"
              />
              {p.label}
              <Check size={20} aria-hidden="true" className={`transition-opacity duration-150 ${active === i ? '' : 'opacity-0'}`} />
            </label>
          ))}
        </div>
      </fieldset>

      <div aria-live="polite" className="stack mt-8">
        {paths.map((p, i) => (
          <div key={p.id} data-on={active === i || undefined}>
            <h2 className="title-lg">{p.title}</h2>
            <p className="mt-3 max-w-md text-lg leading-normal">{p.next}</p>
            <p className="mt-3 max-w-md text-lg leading-normal">{p.tip}</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
              {p.id === 'donor' && <DonateButton />}
              <a href="#form" className="tlink inline-flex min-h-11 items-center lg:hidden">Go to the form</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
