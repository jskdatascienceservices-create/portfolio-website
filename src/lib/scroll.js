let lenis = null

export const setLenis = (instance) => { lenis = instance }
export const getLenis = () => lenis

// Pinning moves a section inside a spacer. Use the original pin start for
// navigation, not the element's current (possibly fixed) viewport position.
const pinnedStarts = new Map()
export const registerPin = (id, getStart) => {
  pinnedStarts.set(id, getStart)
  return () => pinnedStarts.delete(id)
}

export const scrollToId = (href, { offset = -88, immediate = false, updateHash = true } = {}) => {
  const element = typeof href === 'string'
    ? document.getElementById(href.replace(/^#/, ''))
    : href
  if (!element) return
  const pinStart = pinnedStarts.get(element.id)?.()
  const target = Math.max(0, pinStart ?? (element.getBoundingClientRect().top + window.scrollY + offset))
  const complete = () => element.focus({ preventScroll: true })
  if (updateHash && element.id) {
    const hash = `#${element.id}`
    if (window.location.hash !== hash) window.history.pushState(null, '', hash)
  }
  if (lenis) {
    lenis.scrollTo(target, { duration: 1.1, immediate, onComplete: complete })
  } else {
    window.scrollTo({ top: target, behavior: 'auto' })
    complete()
  }
}
