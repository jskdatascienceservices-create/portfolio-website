import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { contact, meta, ui } from '../data/content'
import Monogram from './Monogram'
import { scrollToId } from '../lib/scroll'

gsap.registerPlugin(ScrollTrigger)

export default function Contact() {
  const section = useRef(null)
  useLayoutEffect(() => {
    const match = gsap.matchMedia()
    match.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(section.current.querySelectorAll('[data-closing-line]'), { yPercent: 105 }, {
        yPercent: 0, duration: 1, stagger: 0.1, ease: 'power4.out',
        scrollTrigger: { trigger: section.current, start: 'top 85%', once: true },
      })
    })
    return () => match.revert()
  }, [])

  return (
    <>
      <section id="contact" tabIndex={-1} ref={section} className="relative overflow-hidden border-t border-ink-line px-6 pb-20 pt-24 md:px-10 md:pb-28 md:pt-36">
        <div className="mb-14 flex items-baseline gap-4">
          <span className="font-mono text-[11px] text-flare">05</span>
          <h2 className="text-3xl leading-none md:text-5xl">{ui.contactTitle}</h2>
          <span className="h-px flex-1 bg-ink-line" />
        </div>
        <p className="font-display text-[19vw] uppercase leading-[1.02] md:text-[14vw]">
          <span className="sr-only">{contact.closingLine.join(' ')}</span>
          {contact.closingLine.map((line, index) => (
            <span key={line} className="headline-clip"><span data-closing-line aria-hidden="true" className={`block ${index === contact.closingLine.length - 1 ? 'text-flare' : ''}`}>{line}</span></span>
          ))}
        </p>
        <div className="mt-12 grid gap-8 border-t border-ink-line pt-10 md:grid-cols-[1fr_auto]">
          <p className="max-w-lg text-sm leading-relaxed text-bone-dim md:text-base">{contact.blurb}</p>
          <div className="flex flex-col items-start gap-5 md:items-end">
            <a href={`mailto:${contact.email}`} className="inline-flex min-h-14 items-center gap-10 bg-flare px-7 font-mono text-xs uppercase tracking-wider text-ink transition-transform hover:-translate-y-1 motion-reduce:transform-none">{ui.emailAction}<span aria-hidden="true">↗</span></a>
            <a href={`mailto:${contact.email}`} className="break-all py-2 font-mono text-xs text-bone-dim">{contact.email}</a>
          </div>
        </div>
      </section>
      <footer className="mx-6 grid gap-8 border-t border-ink-line py-10 md:mx-10 lg:grid-cols-[1fr_auto]">
        <div className="flex items-center gap-4"><Monogram size={34} /><span className="font-mono text-[10px] uppercase tracking-wider text-bone-dim">© {new Date().getFullYear()} {meta.name}</span></div>
        <nav aria-label={ui.contactTitle} className="flex flex-wrap items-center gap-6">
          {contact.socials.map((social) => <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" className="py-3 font-mono text-[11px] uppercase tracking-wider hover:text-flare">{social.label} ↗</a>)}
          <a href="#top" aria-label={ui.home} onClick={(event) => { event.preventDefault(); scrollToId('#top', { offset: 0 }) }} className="flex min-h-11 min-w-11 items-center justify-center border border-ink-line" title={ui.home}>↑</a>
        </nav>
        <p className="font-mono text-[10px] uppercase tracking-wider text-bone-dim lg:col-span-2">{contact.footerNote}</p>
      </footer>
    </>
  )
}
