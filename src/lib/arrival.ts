/**
 * Where this visit starts. Usually the top, with the intro. But a link from
 * another page to a section ('/#music') starts at that section, and the
 * browser's Back button returns to where the visitor left off; both skip the
 * intro. Reloads always start from the top.
 */
const KEY = `scroll:${window.location.pathname}`
const [nav] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[]

function readSavedY() {
  if (nav?.type !== 'back_forward') return 0
  try {
    return Number(sessionStorage.getItem(KEY)) || 0
  } catch {
    return 0 // storage blocked
  }
}

const savedY = readSavedY()
const hash = nav?.type === 'reload' ? '' : window.location.hash

window.addEventListener('pagehide', () => {
  try {
    sessionStorage.setItem(KEY, String(Math.round(window.scrollY)))
  } catch {
    // storage blocked: Back starts from the top
  }
})

/** True when the visit starts somewhere other than a fresh, from-the-top load. */
export const arrivedMidPage = savedY > 0 || hash !== ''

/** Scroll to where this visit starts, without animating. */
export function landOnArrival() {
  const target = savedY === 0 && hash ? document.getElementById(hash.slice(1)) : null
  if (target) target.scrollIntoView({ behavior: 'instant' })
  else window.scrollTo({ top: savedY, behavior: 'instant' })
}
