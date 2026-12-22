'use client'

import { useEffect, useState } from 'react'
import DonateButton from '@/components/site/DonateButton'

/**
 * Keeps the donate button in reach on phones. It comes in once the button at
 * the top has scrolled away and leaves before the footer.
 */
export default function DonateBar() {
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const ends = [document.getElementById('give'), document.querySelector('footer')].filter((el) => el !== null)
    const visible = new Set<Element>(ends)
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) visible.add(target)
        else visible.delete(target)
      }
      setShown(visible.size === 0)
    })
    ends.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <div data-shown={shown || undefined} className="donate-bar fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper px-5 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 md:hidden">
      <DonateButton className="w-full" />
    </div>
  )
}
