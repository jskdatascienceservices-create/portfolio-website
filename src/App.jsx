import { useCallback, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Loader from './components/Loader'
import Nav from './components/Nav'
import Menu from './components/Menu'
import Hero from './components/Hero'
import About from './components/About'
import Journey from './components/Journey'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'
import { ui } from './data/content'
import { useReducedMotion } from './hooks/useMediaQuery'
import { setLenis, scrollToId } from './lib/scroll'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const reduced = useReducedMotion()
  const [loaded, setLoaded] = useState(reduced)
  const [menuOpen, setMenuOpen] = useState(false)
  const lenisRef = useRef(null)
  const initialHashHandled = useRef(false)

  useEffect(() => {
    if (reduced) return
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true, syncTouch: false })
    lenisRef.current = lenis
    setLenis(lenis)
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      lenisRef.current = null
      setLenis(null)
    }
  }, [reduced])

  useEffect(() => {
    const locked = (!loaded && !reduced) || menuOpen
    const previousOverflow = document.documentElement.style.overflow
    if (lenisRef.current) locked ? lenisRef.current.stop() : lenisRef.current.start()
    document.documentElement.style.overflow = locked ? 'hidden' : ''
    return () => { document.documentElement.style.overflow = previousOverflow }
  }, [loaded, menuOpen, reduced])

  useEffect(() => {
    if (!loaded && !reduced) return
    let active = true
    const frame = requestAnimationFrame(() => {
      ScrollTrigger.refresh()
      if (!initialHashHandled.current) {
        initialHashHandled.current = true
        if (window.location.hash) scrollToId(window.location.hash, { immediate: true, updateHash: false })
      }
    })
    document.fonts?.ready.then(() => { if (active) ScrollTrigger.refresh() })
    const navigateHash = () => {
      if (window.location.hash) scrollToId(window.location.hash, { updateHash: false })
    }
    window.addEventListener('hashchange', navigateHash)
    return () => {
      active = false
      cancelAnimationFrame(frame)
      window.removeEventListener('hashchange', navigateHash)
    }
  }, [loaded, reduced])

  const finishLoading = useCallback(() => setLoaded(true), [])
  const closeMenu = useCallback(() => setMenuOpen(false), [])
  const busy = !loaded && !reduced

  return (
    <>
      {busy && <Loader onComplete={finishLoading} />}
      <div inert={busy}>
        <a href="#main-content" className="skip-link" onClick={(event) => { event.preventDefault(); scrollToId('#main-content', { offset: 0 }) }}>{ui.skipLink}</a>
        <Nav menuOpen={menuOpen} onToggleMenu={() => setMenuOpen(true)} />
        <Menu open={menuOpen} onClose={closeMenu} />
        <main id="main-content" tabIndex={-1}>
          <Hero ready={loaded || reduced} />
          <About />
          <Journey />
          <Projects />
          <Skills />
          <Contact />
        </main>
      </div>
    </>
  )
}
