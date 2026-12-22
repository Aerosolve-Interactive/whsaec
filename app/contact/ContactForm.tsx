'use client'

import { useEffect, useRef, useState } from 'react'
import { CONTACT_FORM_URL } from '@/lib/site'
import { paths, usePath } from './paths'

/** The Google Form's own ids for the two fields we can start for people. */
const ORGANIZATION = 'entry.386156884'
const MESSAGE = 'entry.494442086'

function formUrl(path: (typeof paths)[number]) {
  const url = new URL(CONTACT_FORM_URL)
  url.searchParams.set('embedded', 'true')
  if (path.start || path.id === 'other') url.searchParams.set('usp', 'pp_url')
  if (path.start) url.searchParams.set(MESSAGE, path.start)
  if (path.id === 'other') url.searchParams.set(ORGANIZATION, 'None')
  return url.href
}

/**
 * The club's Google Form, with the message begun to match the choice on the
 * left. Once someone clicks into the form it is left alone, so switching the
 * choice can never wipe what they typed.
 */
export default function ContactForm() {
  const chosen = paths[usePath()]
  const frame = useRef<HTMLIFrameElement>(null)
  const [touched, setTouched] = useState<typeof chosen | null>(null)
  const src = formUrl(touched ?? chosen)

  useEffect(() => {
    // Clicking into another site's frame takes focus away from this window.
    const onBlur = () => {
      if (document.activeElement === frame.current) setTouched((t) => t ?? chosen)
    }
    window.addEventListener('blur', onBlur)
    return () => window.removeEventListener('blur', onBlur)
  }, [chosen])

  return (
    // A new key makes a new frame, so choices do not pile up in the Back button.
    <iframe
      key={src}
      ref={frame}
      src={src}
      title="AeroServe contact form (Google Forms)"
      className="mt-5 block h-[1180px] w-full rounded border border-line bg-white"
    >
      Loading...
    </iframe>
  )
}
