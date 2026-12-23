export const MOTION_KEY = 'motion'

/** Inline script run in <head> so the right state is set before first paint. */
export const motionInitScript = `(function(){try{var r=matchMedia('(prefers-reduced-motion: reduce)').matches;var s=localStorage.getItem('${MOTION_KEY}');document.documentElement.dataset.motion=(r||s==='off')?'off':'on'}catch(e){document.documentElement.dataset.motion='on'}})()`

export function prefersReducedMotion() {
  return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches
}

/** Visitor choice saved in the browser. Reduced motion always wins. */
export function readEnabled() {
  if (prefersReducedMotion()) return false
  try {
    return localStorage.getItem(MOTION_KEY) !== 'off'
  } catch {
    return true
  }
}

export function saveEnabled(enabled: boolean) {
  try {
    localStorage.setItem(MOTION_KEY, enabled ? 'on' : 'off')
  } catch {
    // storage blocked: the choice lasts for this visit only
  }
}

/** Run when the browser is idle; falls back to a timeout in Safari. */
export function whenIdle(fn: () => void) {
  if (typeof requestIdleCallback === 'function') {
    const id = requestIdleCallback(fn, { timeout: 2500 })
    return () => cancelIdleCallback(id)
  }
  const id = window.setTimeout(fn, 800)
  return () => window.clearTimeout(id)
}

/**
 * Scroll-linked effects for elements marked data-parallax. GSAP loads as its own chunk,
 * only when motion is on and such an element exists. Returns a function that reverts everything.
 */
export function startScrollEffects(): () => void {
  if (!document.querySelector('[data-parallax]')) return () => {}
  let revert = () => {}
  let cancelled = false

  const cancelIdle = whenIdle(async () => {
    const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')])
    if (cancelled) return
    gsap.registerPlugin(ScrollTrigger)
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
        // Decorative layers can ask for a minimum screen width, so phones do less work.
        if (window.innerWidth < Number(el.dataset.parallaxMin ?? 0)) return
        const amount = Number(el.dataset.parallax) || 40
        gsap.fromTo(
          el,
          { y: -amount },
          {
            y: amount,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
          },
        )
      })
    })
    revert = () => ctx.revert()
    document.documentElement.dataset.scrollFx = 'ready'
  })

  return () => {
    cancelled = true
    cancelIdle()
    revert()
    delete document.documentElement.dataset.scrollFx
  }
}
