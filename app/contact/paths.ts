import { useSyncExternalStore } from 'react'

/** The five kinds of visitor. `start` begins their message in the form for them. */
export const paths = [
  {
    id: 'student',
    label: 'Student',
    title: 'Join AeroServe',
    next: 'We will write back with how to get involved.',
    tip: 'Put your school in “School or Organization” and tell us what you want to build.',
    start: 'I am a student and I want to join. ',
  },
  {
    id: 'partner',
    label: 'School or nonprofit',
    title: 'Request kits or a build day',
    next: 'We will reply to talk through who you serve and what we can bring.',
    tip: 'Tell us your organization, the age group, and roughly how many kids.',
    start: 'We would like kits or a build day. ',
  },
  {
    id: 'donor',
    label: 'Donor',
    title: 'Give money, supplies, or space',
    next: 'Money goes through Zeffy and takes no form. For supplies or a sponsored build day, send a message.',
    tip: 'Tell us what you would like to offer.',
    start: 'I would like to offer: ',
  },
  {
    id: 'mentor',
    label: 'Rocketry mentor',
    title: 'Mentor Octane Rocketry',
    next: 'This form goes to AeroServe, which supports the team. We will put you in touch with them.',
    tip: 'Start your message with “Octane Rocketry mentor” and tell us what you have built or flown.',
    start: 'Octane Rocketry mentor: ',
  },
  {
    id: 'other',
    label: 'Someone else',
    title: 'Ask us anything',
    next: 'Your message goes to the students who run the program.',
    tip: 'If you are not with an organization, write “None” in that field. It is required.',
    start: '',
  },
] as const

export type PathId = (typeof paths)[number]['id']

// The choice lives in the URL hash, so /contact#partner can be linked to.
const subscribe = (cb: () => void) => {
  window.addEventListener('hashchange', cb)
  return () => window.removeEventListener('hashchange', cb)
}
const read = () => window.location.hash.slice(1)

export function usePath() {
  const hash = useSyncExternalStore(subscribe, read, () => '')
  return Math.max(paths.findIndex((p) => p.id === hash), 0)
}

export function choosePath(id: PathId) {
  window.history.replaceState(null, '', `#${id}`)
  window.dispatchEvent(new HashChangeEvent('hashchange'))
}
