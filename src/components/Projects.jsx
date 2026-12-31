import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { projects, ui } from '../data/content'
import SmartImage from './SmartImage'
import { useReducedMotion, useIsTouch } from '../hooks/useMediaQuery'

gsap.registerPlugin(ScrollTrigger)

function ProjectCard({ project, index }) {
  const card = useRef(null)
  const hitArea = useRef(null)
  const media = useRef(null)
  const [flipped, setFlipped] = useState(false)
  const [hovered, setHovered] = useState(false)
  const touch = useIsTouch()
  const reduced = useReducedMotion()
  const alternate = flipped || (!touch && hovered)

  useLayoutEffect(() => {
    const match = gsap.matchMedia()
    match.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(card.current, { opacity: 0, y: 35 }, {
        opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: card.current, start: 'top 94%', once: true },
      })
    })
    return () => match.revert()
  }, [])

  useLayoutEffect(() => {
    if (touch || reduced) return
    const element = hitArea.current
    const picture = media.current
    gsap.set(picture, { transformPerspective: 1000 })
    const rotateX = gsap.quickTo(picture, 'rotationX', { duration: 0.4, ease: 'power2.out' })
    const rotateY = gsap.quickTo(picture, 'rotationY', { duration: 0.4, ease: 'power2.out' })
    const move = (event) => {
      // Measure the untransformed wrapper, so rotation doesn't feed back into
      // cursor maths and produce wobble near the edges.
      const rect = element.getBoundingClientRect()
      rotateY(((event.clientX - rect.left) / rect.width - 0.5) * 6)
      rotateX(-((event.clientY - rect.top) / rect.height - 0.5) * 6)
    }
    const reset = () => { rotateX(0); rotateY(0) }
    element.addEventListener('pointermove', move)
    element.addEventListener('pointerleave', reset)
    return () => {
      element.removeEventListener('pointermove', move)
      element.removeEventListener('pointerleave', reset)
      rotateX.tween.kill()
      rotateY.tween.kill()
      gsap.set(picture, { clearProps: 'transform' })
    }
  }, [touch, reduced])

  return (
    <article ref={card} className={`min-w-0 ${index % 2 ? 'lg:mt-28' : ''}`} aria-labelledby={`project-${project.id}`}>
      <div ref={hitArea} className="mb-7" onPointerEnter={(event) => { if (event.pointerType === 'mouse') setHovered(true) }} onPointerLeave={() => setHovered(false)}>
        <div ref={media} className="relative aspect-[5/4] bg-ink-soft lg:aspect-[4/5]">
          <div className="absolute inset-0 overflow-hidden" aria-hidden={alternate}>
            <SmartImage image={project.image} />
          </div>
          <div data-alternate-preview aria-hidden={!alternate} className={`absolute inset-0 overflow-hidden transition-opacity duration-500 motion-reduce:transition-none ${alternate ? 'opacity-100' : 'opacity-0'}`}>
            <SmartImage image={project.hoverImage} variant="secondary" />
          </div>
          <div aria-hidden="true" className="absolute left-6 top-6 flex items-center gap-3 font-mono text-xs text-bone">
            <span className="h-px w-6 bg-flare" />{project.index}
          </div>
          <span aria-hidden="true" className="absolute bottom-6 left-6 font-mono text-[10px] uppercase tracking-wider text-bone-dim">{alternate ? ui.alternateView : ui.primaryView}</span>
          <button type="button" onClick={() => setFlipped((value) => !value)} aria-label={`${ui.projectPreview}: ${project.title}`} aria-pressed={flipped} title={ui.previewHint} className="absolute bottom-4 right-4 flex min-h-11 min-w-11 items-center justify-center border border-bone/30 bg-ink text-xl text-bone">
            <span aria-hidden="true">⇄</span>
          </button>
        </div>
      </div>
      <div className="border-t border-ink-line pt-5">
        <h3 id={`project-${project.id}`} className="text-3xl leading-tight md:text-4xl">{project.title}</h3>
        <p className="mt-2 font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-bone-dim">{project.subtitle}</p>
      </div>
      <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${project.title} tools`}>
        {project.tags.map((tag) => <li key={tag} className="border border-flare/30 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-flare">{tag}</li>)}
      </ul>
      <dl className="mt-6 space-y-4">
        {Object.entries(ui.projectLabels).map(([key, label]) => (
          <div key={key}>
            <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-bone">{label}</dt>
            <dd className="mt-1 text-sm leading-relaxed text-bone-dim">{project[key]}</dd>
          </div>
        ))}
      </dl>
      {project.links.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-5">
          {project.links.map((link) => (
            <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-3 border-b border-flare/40 font-mono text-xs text-flare hover:border-flare">
              {link.label}<span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      )}
    </article>
  )
}

export default function Projects() {
  return (
    <section id="projects" tabIndex={-1} className="relative border-t border-ink-line px-6 py-24 md:px-10 md:py-36">
      <div className="mb-16 flex items-baseline gap-4">
        <span className="font-mono text-[11px] text-flare">03</span>
        <h2 className="text-3xl leading-none md:text-5xl">{ui.projectsTitle}</h2>
        <span className="h-px flex-1 bg-ink-line" />
        <span className="font-mono text-xs text-bone-dim">{String(projects.length).padStart(2, '0')}</span>
      </div>
      <div className="grid items-start gap-x-10 gap-y-20 md:grid-cols-2 lg:gap-x-20">
        {projects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}
      </div>
    </section>
  )
}
