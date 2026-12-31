import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { hero, meta } from '../data/content'
import { useReducedMotion, useIsTouch } from '../hooks/useMediaQuery'
import { scrollToId } from '../lib/scroll'

export default function Hero({ ready }) {
  const sectionRef = useRef(null)
  const frameRef = useRef(null)
  const lensRef = useRef(null)
  const innerRef = useRef(null)
  const [colour, setColour] = useState(false)
  const reduced = useReducedMotion()
  const touch = useIsTouch()
  const interactive = !reduced && !touch && !colour

  // GSAP owns transforms from the start; no inline percentage transform is
  // left behind as a second, fixed pixel offset after the entrance.
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const lines = sectionRef.current.querySelectorAll('[data-hero-line]')
      const details = sectionRef.current.querySelectorAll('[data-hero-detail]')
      if (reduced) return
      gsap.set(lines, { yPercent: ready ? 105 : 0 })
      if (ready) {
        gsap.timeline()
          .to(lines, { yPercent: 0, duration: 1.1, stagger: 0.1, ease: 'power4.out' })
          .fromTo(details, { opacity: 0, y: 16 }, {
            opacity: 1, y: 0, duration: 0.7, stagger: 0.08, ease: 'power2.out',
          }, 0.25)
      }
    }, sectionRef)
    return () => ctx.revert()
  }, [ready, reduced])

  // A static radial mask gives the lens its soft edge. Only translation and
  // opacity animate: the matching image inside counter-translates so it stays
  // registered with the base portrait, without animating mask coordinates.
  useLayoutEffect(() => {
    if (!interactive) return
    const frame = frameRef.current
    const lens = lensRef.current
    const inner = innerRef.current
    let radius = 120
    let pointer = null
    const xTo = gsap.quickTo(lens, 'x', { duration: 0.25, ease: 'power2.out' })
    const yTo = gsap.quickTo(lens, 'y', { duration: 0.25, ease: 'power2.out' })
    const ixTo = gsap.quickTo(inner, 'x', { duration: 0.25, ease: 'power2.out' })
    const iyTo = gsap.quickTo(inner, 'y', { duration: 0.25, ease: 'power2.out' })

    const place = (event, immediate = false) => {
      pointer = { clientX: event.clientX, clientY: event.clientY }
      const rect = frame.getBoundingClientRect()
      const x = event.clientX - rect.left - radius
      const y = event.clientY - rect.top - radius
      if (immediate) {
        xTo(x, x)
        yTo(y, y)
        ixTo(-x, -x)
        iyTo(-y, -y)
      } else {
        xTo(x)
        yTo(y)
        ixTo(-x)
        iyTo(-y)
      }
    }
    const measure = () => {
      radius = Math.min(190, Math.max(95, frame.clientWidth * 0.28))
      Object.assign(lens.style, { width: `${radius * 2}px`, height: `${radius * 2}px` })
      Object.assign(inner.style, { width: `${frame.clientWidth}px`, height: `${frame.clientHeight}px` })
      if (pointer) place(pointer, true)
    }
    measure()
    const resize = new ResizeObserver(measure)
    resize.observe(frame)
    const show = (event) => {
      place(event, true)
      gsap.to(lens, { opacity: 1, duration: 0.25, overwrite: 'auto' })
    }
    const move = (event) => place(event)
    const hide = () => {
      pointer = null
      gsap.to(lens, { opacity: 0, duration: 0.25, overwrite: 'auto' })
    }
    frame.addEventListener('pointerenter', show)
    frame.addEventListener('pointermove', move)
    frame.addEventListener('pointerleave', hide)
    return () => {
      resize.disconnect()
      frame.removeEventListener('pointerenter', show)
      frame.removeEventListener('pointermove', move)
      frame.removeEventListener('pointerleave', hide)
      ;[xTo, yTo, ixTo, iyTo].forEach((quick) => quick.tween.kill())
      gsap.killTweensOf([lens, inner])
    }
  }, [interactive])

  return (
    <section id="top" ref={sectionRef} tabIndex={-1} className="hero-section relative isolate flex min-h-svh flex-col justify-end overflow-hidden px-6 pb-9 pt-32 md:px-10 md:pb-12">
      <div className="hero-orbit pointer-events-none absolute" aria-hidden="true" />
      <div ref={frameRef} className="hero-portrait absolute right-0 top-0 select-none">
        <img
          src={hero.portrait.src} alt={hero.portrait.label} fetchPriority="high"
          width="900" height="900"
          className="h-full w-full object-cover object-[center_18%]"
          style={colour || reduced ? undefined : { filter: 'grayscale(1) contrast(1.12) brightness(0.72)' }}
        />
        {interactive && (
          <div ref={lensRef} data-portrait-lens aria-hidden="true" className="portrait-lens pointer-events-none absolute left-0 top-0 opacity-0">
            <div ref={innerRef} className="absolute left-0 top-0">
              <img src={hero.portrait.src} alt="" className="h-full w-full object-cover object-[center_18%]" width="900" height="900" />
            </div>
          </div>
        )}
        <div className="hero-photo-shade pointer-events-none absolute inset-0" />
        {!reduced && (
          <button
            type="button" onClick={() => setColour((value) => !value)}
            aria-label={hero.portraitToggle} aria-pressed={colour}
            className="portrait-toggle absolute bottom-[30%] right-6 z-20 min-h-11 border border-bone/35 bg-ink/65 px-3 font-mono text-[10px] uppercase tracking-wider text-bone backdrop-blur-sm md:bottom-auto md:right-10 md:top-28"
          >
            {touch ? hero.portraitTapHint : hero.portraitToggle} <span aria-hidden="true">↗</span>
          </button>
        )}
      </div>

      <p data-hero-detail className="pointer-events-none absolute left-6 top-32 max-w-52 font-mono text-[10px] uppercase leading-relaxed tracking-[0.18em] text-bone-dim md:left-10 md:top-36">
        {hero.signature}
      </p>
      <div className="pointer-events-none relative z-10 mt-52 md:mt-28">
        <p data-hero-detail className="mb-7 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.24em] text-flare md:text-xs">
          <span className="h-px w-8 bg-flare" aria-hidden="true" />{hero.eyebrow}
        </p>
        <h1 aria-label={meta.name} className="hero-name display-xl">
          {hero.nameLines.map((line) => (
            <span key={line} className="headline-clip">
              <span data-hero-line aria-hidden="true" className="block">{line}</span>
            </span>
          ))}
        </h1>
        <div data-hero-detail className="mt-8 flex flex-col gap-6 border-t border-bone/20 pt-6 md:flex-row md:items-end md:justify-between">
          <p className="max-w-md text-sm leading-relaxed text-bone/75">{hero.standfirst}</p>
          <div className="pointer-events-auto flex flex-wrap items-center justify-between gap-5 md:justify-end">
            <div className="font-mono text-[10px] uppercase tracking-wider text-bone/70 md:text-right">
              <p>{hero.location}</p>
              {!touch && !reduced && <p className="mt-1 text-flare">{hero.portraitHint}</p>}
            </div>
            <a href={hero.cta.href} onClick={(event) => { event.preventDefault(); scrollToId(hero.cta.href) }} className="inline-flex min-h-12 items-center gap-4 border border-bone/40 px-5 font-mono text-[10px] uppercase tracking-wider hover:bg-bone hover:text-ink">
              {hero.cta.label}<span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
