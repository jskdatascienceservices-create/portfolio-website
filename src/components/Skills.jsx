import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { skills, skillLevels, certifications, ui } from '../data/content'
import { useReducedMotion, useIsTouch } from '../hooks/useMediaQuery'

gsap.registerPlugin(ScrollTrigger)

function MarqueeRow({ reverse, paused }) {
  const list = reverse ? [...skills].reverse() : skills
  return (
    <div className="overflow-hidden" aria-hidden="true">
      <div className={`marquee-track flex w-max ${paused ? 'marquee-paused' : ''}`} style={{ '--marquee-duration': reverse ? '36s' : '28s', animationDirection: reverse ? 'reverse' : 'normal' }}>
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center gap-10 pr-10 md:gap-16 md:pr-16">
            {list.map((skill) => (
              <div key={skill} className="flex items-center gap-10 md:gap-16">
                <span className={`whitespace-nowrap font-display text-[12vw] uppercase leading-tight md:text-[7vw] ${reverse ? 'text-bone/45' : 'text-bone'}`}>{skill}</span>
                <span className="h-3 w-3 rotate-45 bg-flare" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Skills() {
  const section = useRef(null)
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [inView, setInView] = useState(true)
  const reduced = useReducedMotion()
  const touch = useIsTouch()
  const staticList = reduced || touch

  useLayoutEffect(() => {
    const match = gsap.matchMedia()
    match.add('(prefers-reduced-motion: no-preference)', () => {
      section.current.querySelectorAll('[data-skill-fill]').forEach((bar) => {
        gsap.fromTo(bar, { scaleX: 0 }, {
          scaleX: Number(bar.dataset.value) / 100, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: bar, start: 'top 95%', once: true },
        })
      })
    })
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting))
    observer.observe(section.current)
    return () => { observer.disconnect(); match.revert() }
  }, [])

  return (
    <section id="skills" tabIndex={-1} ref={section} className="border-t border-ink-line py-24 md:py-36">
      <div className="mb-12 flex flex-wrap items-baseline gap-4 px-6 md:px-10">
        <span className="font-mono text-[11px] text-flare">04</span>
        <h2 className="text-3xl leading-none md:text-5xl">{ui.skillsTitle}</h2>
        <span className="h-px flex-1 bg-ink-line" />
        {!staticList && <button type="button" onClick={() => setPaused((value) => !value)} aria-pressed={paused} className="min-h-11 border border-ink-line px-4 font-mono text-[10px] uppercase tracking-wider">{paused ? ui.resumeMotion : ui.pauseMotion}</button>}
      </div>
      <div className="border-y border-ink-line py-8 md:py-12" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
        <ul className={staticList ? 'flex flex-wrap gap-x-8 gap-y-5 px-6 md:px-10' : 'sr-only'}>
          {skills.map((skill) => <li key={skill} className="font-display text-4xl uppercase md:text-6xl">{skill}</li>)}
        </ul>
        {!staticList && <><MarqueeRow paused={paused || hovered || !inView} /><MarqueeRow reverse paused={paused || hovered || !inView} /></>}
      </div>
      <div className="mt-16 grid gap-14 px-6 md:px-10 lg:grid-cols-[1.2fr_1fr] lg:gap-24">
        <div>
          <h3 className="text-2xl leading-tight">{ui.skillLevelsTitle}</h3>
          <p className="mt-3 text-xs leading-relaxed text-bone-dim">{ui.skillLevelsNote}</p>
          <ul className="mt-5">
            {skillLevels.map((skill) => (
              <li key={skill.label} className="group relative border-b border-ink-line py-5" tabIndex={0} aria-label={`${skill.label}: ${skill.value}% — ${ui.skillLevelsTitle}`}>
                <div className="mb-3 flex justify-between font-mono text-xs text-bone"><span>{skill.label}</span><span>{skill.value}%</span></div>
                <div className="skill-track h-1 w-full bg-flare/15" role="meter" aria-label={skill.label} aria-valuenow={skill.value} aria-valuemin={0} aria-valuemax={100} aria-valuetext={`${skill.value}% — ${ui.skillLevelsTitle}`}>
                  <div data-skill-fill data-value={skill.value} className="skill-fill h-full w-full bg-flare" style={{ transform: `scaleX(${skill.value / 100})` }} />
                </div>
                <span role="tooltip" className="pointer-events-none absolute right-0 top-0 z-10 -translate-y-1/2 border border-ink-line bg-ink-soft px-3 py-2 font-mono text-[10px] text-bone opacity-0 group-hover:opacity-100 group-focus:opacity-100">{skill.label} · {skill.value}%</span>
              </li>
            ))}
          </ul>
          <details className="mt-5 text-xs text-bone-dim">
            <summary className="cursor-pointer py-3 font-mono">{ui.skillTableLabel}</summary>
            <table className="mt-3 w-full text-left">
              <caption className="sr-only">{ui.skillLevelsTitle}</caption>
              <thead><tr><th className="py-3 font-normal">{ui.skillColumn}</th><th className="py-3 text-right font-normal">{ui.levelColumn}</th></tr></thead>
              <tbody>{skillLevels.map((skill) => <tr key={skill.label} className="border-t border-ink-line"><th scope="row" className="py-3 font-normal">{skill.label}</th><td className="text-right tabular-nums">{skill.value}%</td></tr>)}</tbody>
            </table>
          </details>
        </div>
        <div>
          <h3 className="mb-8 text-2xl leading-tight">{ui.certificationTitle}</h3>
          {certifications.map((cert) => (
            <div key={cert.name} className="flex gap-5 border-t border-ink-line py-6">
              <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rotate-45 bg-flare" />
              <div><p className="text-base leading-relaxed">{cert.name}</p><p className="mt-3 font-mono text-xs text-bone-dim">{cert.issuer} · {cert.date}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
