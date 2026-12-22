'use client'

import { useSyncExternalStore } from 'react'
import { ArrowDown } from 'lucide-react'
import DonateButton from '@/components/site/DonateButton'

const paths = [
  {
    id: 'student',
    label: 'Student',
    title: 'Join AeroServe',
    next: 'We will write back with how to get involved.',
    tip: 'Put your school in “School or Organization” and tell us what you want to build.',
  },
  {
    id: 'partner',
    label: 'Partner',
    title: 'Request kits or a build day',
    next: 'We will reply to talk through who you serve and what we can bring.',
    tip: 'Tell us your organization, the age group, and roughly how many kids.',
  },
  {
    id: 'donor',
    label: 'Donor',
    title: 'Give money, supplies, or space',
    next: 'Money goes through Zeffy and takes no form. For supplies or a sponsored build day, send a message.',
    tip: 'Tell us what you would like to offer.',
  },
  {
    id: 'other',
    label: 'Other',
    title: 'Ask us anything',
    next: 'Your message goes to the students who run the program.',
    tip: 'If you are not with an organization, write “None” in that field. It is required.',
  },
] as const

type PathId = (typeof paths)[number]['id']

// The choice lives in the URL hash, so /contact#partner can be linked to.
const subscribe = (cb: () => void) => {
  window.addEventListener('hashchange', cb)
  return () => window.removeEventListener('hashchange', cb)
}
const read = () => window.location.hash.slice(1)

export default function ContactGuide() {
  const hash = useSyncExternalStore(subscribe, read, () => '')
  const active = paths.find((p) => p.id === hash) ?? paths[0]

  function choose(id: PathId) {
    window.history.replaceState(null, '', `#${id}`)
    window.dispatchEvent(new HashChangeEvent('hashchange'))
  }

  return (
    <div>
      <fieldset>
        <legend className="font-semibold">I am a</legend>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {paths.map((p) => (
            <label
              key={p.id}
              className="flex min-h-12 cursor-pointer items-center justify-center rounded-[0.625rem] border-[1.5px] border-ink/40 px-3 font-semibold transition-colors hover:border-ink has-checked:border-ink has-checked:bg-ink has-checked:text-paper has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-sky"
            >
              <input
                type="radio"
                name="visitor"
                value={p.id}
                checked={active.id === p.id}
                onChange={() => choose(p.id)}
                className="sr-only"
              />
              {p.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div aria-live="polite" className="mt-8 lg:min-h-[17rem]">
        <h2 className="display-md">{active.title}</h2>
        <p className="mt-4 max-w-md text-ink-soft">{active.next}</p>
        <p className="mt-3 max-w-md text-ink-soft">{active.tip}</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          {active.id === 'donor' && <DonateButton />}
          <a href="#form" className="tlink inline-flex min-h-11 items-center gap-2 lg:hidden">
            Go to the form
            <ArrowDown size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  )
}
