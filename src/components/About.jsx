import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { about } from '../data/content'

gsap.registerPlugin(ScrollTrigger)

export default function About() {
  const sectionRef = useRef(null)
  const wordsRef = useRef([])

  useLayoutEffect(() => {
    const words = wordsRef.current.filter(Boolean)
    if (!words.length) return

    const mm = gsap.matchMedia()

    mm.add(
      {
        animate: '(prefers-reduced-motion: no-preference)',
        reduced: '(prefers-reduced-motion: reduce)',
      },
      (ctx) => {
        const { reduced } = ctx.conditions

        if (reduced) {
          // Resolve straight to the finished state rather than snapping later.
          gsap.set(words, { opacity: 1 })
          return
        }

        gsap.fromTo(
          words,
          { opacity: 0.14 },
          {
            opacity: 1,
            ease: 'none',
            stagger: 0.08,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 78%',
              end: 'bottom 80%',
              scrub: 0.4,
            },
          }
        )
      }
    )

    return () => mm.revert()
  }, [])

  const words = about.statement.split(/\s+/)

  return (
    <section
      id="about"
      tabIndex={-1}
      ref={sectionRef}
      className="relative border-t border-ink-line px-6 py-24 md:px-10 md:py-36"
    >
      <div className="mb-14 flex items-baseline gap-4">
        <span className="font-mono text-[11px] text-flare">01</span>
        <h2 className="text-3xl leading-none md:text-5xl">{about.heading}</h2>
        <span className="h-px flex-1 bg-ink-line" />
      </div>

      <div className="grid gap-14 lg:grid-cols-[1.55fr_1fr] lg:gap-20">
        <p className="font-display text-[7.5vw] uppercase leading-[1.16] md:text-[3.4vw]">
          <span className="sr-only">{about.statement}</span>
          {words.map((w, i) => (
            <span
              key={`${w}-${i}`}
              ref={(el) => { wordsRef.current[i] = el }}
              aria-hidden="true"
              className="inline-block"
            >
              {w}
              {'\u00A0'}
            </span>
          ))}
        </p>

        <dl className="h-fit border border-ink-line bg-ink-soft p-6 md:p-8">
          {about.facts.map((f, i) => (
            <div
              key={f.k}
              className={`flex items-baseline justify-between gap-4 py-4 font-mono text-[12px] ${
                i < about.facts.length - 1 ? 'border-b border-ink-line' : ''
              }`}
            >
              <dt className="text-bone-dim">{f.k}</dt>
              <dd className="text-right text-flare">{f.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
