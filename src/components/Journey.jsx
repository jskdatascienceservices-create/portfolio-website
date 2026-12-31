import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { journey, ui } from '../data/content'
import { registerPin } from '../lib/scroll'
import SmartImage from './SmartImage'

const PIN_QUERY = '(min-width: 1024px) and (min-height: 700px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'

gsap.registerPlugin(ScrollTrigger)

export default function Journey() {
  const section = useRef(null)
  const track = useRef(null)
  const viewport = useRef(null)
  const hint = useRef(null)

  useLayoutEffect(() => {
    const media = gsap.matchMedia()
    media.add(PIN_QUERY, () => {
      viewport.current.scrollLeft = 0
      const distance = () => Math.max(0, track.current.scrollWidth - viewport.current.clientWidth)
      hint.current.textContent = ui.journeyHint
      const tween = gsap.to(track.current, {
        x: () => -distance(), ease: 'none',
        scrollTrigger: {
          trigger: section.current, start: 'top top',
          end: () => `+=${Math.max(1, distance())}`,
          pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1,
        },
      })
      const unregister = registerPin('journey', () => tween.scrollTrigger.start)
      // The pinned version remains navigable with arrow keys as well.
      const keydown = (event) => {
        if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
        event.preventDefault()
        window.scrollBy({ top: (event.key === 'ArrowRight' ? 1 : -1) * 330, behavior: 'auto' })
      }
      const region = viewport.current
      region.addEventListener('keydown', keydown)
      return () => {
        unregister()
        region.removeEventListener('keydown', keydown)
        hint.current.textContent = ui.journeyStaticHint
      }
    })
    return () => media.revert()
  }, [])

  return (
    <section id="journey" tabIndex={-1} ref={section} className="journey-section relative border-t border-ink-line">
      <div className="journey-shell">
        <div className="mb-10 flex flex-wrap items-baseline gap-4 px-6 md:px-10">
          <span className="font-mono text-[11px] text-flare">02</span>
          <h2 className="text-3xl leading-none md:text-5xl">{ui.journeyTitle}</h2>
          <span className="h-px flex-1 bg-ink-line" />
          <span ref={hint} className="font-mono text-[10px] uppercase tracking-wider text-bone-dim">{ui.journeyStaticHint}</span>
        </div>
        <div ref={viewport} tabIndex={0} role="region" aria-label={ui.journeyRegion} className="journey-window pb-5" data-lenis-prevent-touch>
          <div ref={track} className="flex w-max gap-5 px-6 md:gap-8 md:px-10">
            {journey.map((item, index) => (
              <article key={item.title} className="journey-card shrink-0 snap-start">
                <div className="journey-media relative mb-5 overflow-hidden bg-ink-soft">
                  <SmartImage image={item.image} variant={index % 2 ? 'secondary' : 'primary'} />
                  <span className="absolute left-5 top-5 bg-flare px-3 py-2 font-mono text-[10px] uppercase tracking-wider text-ink">{item.year}</span>
                </div>
                <div className="mb-4 flex items-center gap-3 border-t border-ink-line pt-4">
                  <span className="h-1.5 w-1.5 rotate-45 bg-flare" aria-hidden="true" />
                  <span className="font-mono text-[10px] text-bone-dim">{String(index + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="text-2xl leading-tight">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-bone-dim">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
