'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'

export interface StoryStep {
  title: string
  body: string
  photo: ReactNode
}

/**
 * A photo that stays in place while the steps scroll past it, changing as each
 * one arrives. On phones every step simply has its own photo above it.
 */
export default function ProjectStory({ steps }: { steps: StoryStep[] }) {
  const [active, setActive] = useState(0)
  const items = useRef<(HTMLLIElement | null)[]>([])

  useEffect(() => {
    // Fires for whichever step is crossing the middle of the window.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(items.current.indexOf(entry.target as HTMLLIElement))
        }
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )
    items.current.forEach((el) => el && observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="grid lg:grid-cols-2">
      <div className="sticky top-16 hidden h-[calc(100dvh-4rem)] lg:block">
        {steps.map((step, i) => (
          <div
            key={step.title}
            className={`story-photo absolute inset-0 ${i === active ? 'opacity-100' : 'opacity-0'}`}
            aria-hidden={i !== active}
          >
            {step.photo}
          </div>
        ))}
      </div>
      <ol>
        {steps.map((step, i) => (
          <li
            key={step.title}
            ref={(el) => {
              items.current[i] = el
            }}
            className="lg:flex lg:min-h-[calc(100dvh-4rem)] lg:items-center"
          >
            <div className="aspect-[4/5] sm:aspect-[3/2] lg:hidden">{step.photo}</div>
            <div className="px-5 pb-16 pt-8 md:px-10 lg:py-16 lg:pl-20">
              <h3 className="shout-lg">{step.title}</h3>
              <p className="lede mt-5 max-w-md">{step.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
