/**
 * One shared IntersectionObserver for everything that animates once when it
 * comes into view. Timing tokens and the animations themselves are in
 * globals.css.
 *
 * MOTION_SCRIPT runs in <head> and sets data-motion on <html>, which is what
 * lets the CSS hide things before they are seen. Without JavaScript, or with
 * reduced motion on, it is never set and everything is simply visible. If this
 * module has not started within four seconds the attribute is taken off again.
 */
export const MOTION_SCRIPT = `(function(d){if(matchMedia('(prefers-reduced-motion: no-preference)').matches&&'IntersectionObserver'in window){d.dataset.motion='';setTimeout(function(){if(!window.__motion)delete d.dataset.motion},4000)}})(document.documentElement)`

declare global {
  interface Window {
    __motion?: boolean
  }
}

const waiting = new WeakMap<Element, () => void>()
let observer: IntersectionObserver | undefined

export const motionOn = () => document.documentElement.dataset.motion !== undefined

/** Calls back once, the first time `el` is seen. Returns a cleanup function. */
export function whenSeen(el: Element, callback: () => void) {
  window.__motion = true
  if (!motionOn()) {
    callback()
    return () => {}
  }
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        // Already scrolled past counts as seen, for example after an anchor link.
        if (!entry.isIntersecting && entry.boundingClientRect.bottom > 0) continue
        observer?.unobserve(entry.target)
        waiting.get(entry.target)?.()
        waiting.delete(entry.target)
      }
    },
    { rootMargin: '0px 0px -8% 0px' }
  )
  waiting.set(el, callback)
  observer.observe(el)
  return () => {
    observer?.unobserve(el)
    waiting.delete(el)
  }
}
