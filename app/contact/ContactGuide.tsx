'use client'

import { useSyncExternalStore } from 'react'
import DonateButton from '@/components/site/DonateButton'
import { OCTANE } from '@/lib/octane'

const allPaths = [
  {
    id: 'student',
    label: 'Student',
    title: 'Join AeroServe',
    next: 'We will write back with how to get involved.',
    tip: 'Put your school in “School or Organization” and tell us what you want to build.',
  },
  {
    id: 'partner',
    label: 'School or nonprofit',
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
    id: 'mentor',
    label: 'Rocketry mentor',
    title: 'Mentor Octane Rocketry',
    next: 'This form goes to AeroServe, which supports the team. We will put you in touch with them.',
    tip: 'Start your message with “Octane Rocketry mentor” and tell us what you have built or flown.',
  },
  {
    id: 'octane-donor',
    label: 'Octane Rocketry donor',
    title: 'Give to Octane Rocketry',
    next: 'The team does not have an online donation form yet. Send a message and we will write back with how to give.',
    tip: 'Start your message with “Octane Rocketry donation”.',
  },
  {
    id: 'other',
    label: 'Someone else',
    title: 'Ask us anything',
    next: 'Your message goes to the students who run the program.',
    tip: 'If you are not with an organization, write “None” in that field. It is required.',
  },
] as const

// Only needed until the team has a donation form of its own.
const paths = allPaths.filter((p) => p.id !== 'octane-donor' || !OCTANE.donateUrl)

type PathId = (typeof allPaths)[number]['id']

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
        <legend className="title-lg">Who are you?</legend>
        <div className="mt-4 border-b border-line">
          {paths.map((p) => (
            <label
              key={p.id}
              className="flex min-h-14 cursor-pointer items-center gap-4 border-t border-line text-lg has-checked:font-semibold has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-sky"
            >
              <input
                type="radio"
                name="visitor"
                value={p.id}
                checked={active.id === p.id}
                onChange={() => choose(p.id)}
                className="h-5 w-5 accent-sky"
              />
              {p.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div aria-live="polite" className="mt-8 lg:min-h-[12rem]">
        <h2 className="title-lg">{active.title}</h2>
        <p className="mt-3 max-w-md text-lg leading-normal">{active.next}</p>
        <p className="mt-3 max-w-md text-lg leading-normal">{active.tip}</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
          {active.id === 'donor' && <DonateButton />}
          <a href="#form" className="tlink inline-flex min-h-11 items-center lg:hidden">Go to the form</a>
        </div>
      </div>
    </div>
  )
}
