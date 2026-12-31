import { useState, useEffect } from 'react'

export function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia(query).matches
  })

  useEffect(() => {
    const mq = window.matchMedia(query)
    const onChange = () => setMatches(mq.matches)
    onChange()
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [query])

  return matches
}

/** True when the visitor has asked the OS to reduce motion. */
export const useReducedMotion = () =>
  useMediaQuery('(prefers-reduced-motion: reduce)')

/** True on touch devices / anything without a real hover cursor. */
export const useIsTouch = () =>
  useMediaQuery('(hover: none), (pointer: coarse)')

export const useIsMobile = () => useMediaQuery('(max-width: 767px)')
