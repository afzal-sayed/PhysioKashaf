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
