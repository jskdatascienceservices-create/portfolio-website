import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { nav, contact, meta, ui } from '../data/content'
import { useReducedMotion } from '../hooks/useMediaQuery'
import { scrollToId } from '../lib/scroll'
import Monogram from './Monogram'

// A native modal supplies focus containment, an inert background and focus
// restoration. GSAP controls only the panel's entrance/exit.
export default function Menu({ open, onClose }) {
  const dialogRef = useRef(null)
  const panelRef = useRef(null)
  const closeRef = useRef(null)
  const destination = useRef(null)
  const reduced = useReducedMotion()

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    const panel = panelRef.current
    const links = panel.querySelectorAll('[data-menu-link]')
    const timeline = gsap.timeline()
    if (open) {
      destination.current = null
      if (!dialog.open) dialog.showModal()
      closeRef.current.focus({ preventScroll: true })
      timeline.fromTo(panel,
        { yPercent: reduced ? 0 : -100, opacity: reduced ? 0 : 1 },
        { yPercent: 0, opacity: 1, duration: reduced ? 0.1 : 0.65, ease: 'power4.inOut' },
      ).fromTo(links,
        { y: reduced ? 0 : 45, opacity: 0 },
        { y: 0, opacity: 1, duration: reduced ? 0.1 : 0.5, stagger: reduced ? 0 : 0.045, ease: 'power3.out' },
        reduced ? 0 : 0.25,
      )
    } else if (dialog.open) {
      timeline.to(panel, {
        yPercent: reduced ? 0 : -100,
        opacity: reduced ? 0 : 1,
        duration: reduced ? 0.1 : 0.5,
        ease: 'power4.inOut',
        onComplete: () => {
          dialog.close()
          if (destination.current) {
            scrollToId(destination.current)
            destination.current = null
          }
        },
      })
    }
    return () => timeline.kill()
  }, [open, reduced])

  return (
    <dialog
      id="site-menu" ref={dialogRef} aria-label={ui.menu}
      onCancel={(event) => { event.preventDefault(); onClose() }}
      onKeyDown={(event) => {
        if (event.key !== 'Tab') return
        const controls = [...dialogRef.current.querySelectorAll('a[href], button:not([disabled])')]
        const first = controls[0]
        const last = controls[controls.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last?.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first?.focus()
        }
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto overscroll-contain border-0 bg-transparent p-0 text-ink backdrop:bg-transparent"
      data-lenis-prevent
    >
      <div ref={panelRef} className="menu-panel flex flex-col justify-between gap-10 bg-flare px-6 py-6 md:px-10 md:py-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Monogram size={36} accent="currentColor" />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em]">{meta.initials} / {ui.menuTitle}</span>
          </div>
          <button ref={closeRef} type="button" onClick={onClose} className="min-h-11 min-w-11 border border-ink/30 px-4 font-mono text-xs uppercase tracking-widest focus-visible:outline-ink">
            {ui.closeMenu} <span aria-hidden="true">×</span>
          </button>
        </div>
        <nav aria-label={ui.menu} className="flex flex-col">
          {nav.map((item, index) => (
            <a
              key={item.href} href={item.href} data-menu-link
              onClick={(event) => {
                event.preventDefault()
                destination.current = item.href
                onClose()
              }}
              className="group flex items-baseline gap-5 border-b border-ink/20 py-1 focus-visible:outline-ink md:gap-10"
            >
              <span className="font-mono text-[11px]">{String(index + 1).padStart(2, '0')}</span>
              <span className="menu-link font-display uppercase transition-transform duration-300 group-hover:translate-x-3 motion-reduce:transition-none">{item.label}</span>
              <span className="ml-auto text-2xl" aria-hidden="true">↗</span>
            </a>
          ))}
        </nav>
        <div className="flex flex-wrap items-end justify-between gap-6 font-mono text-xs">
          <a href={`mailto:${contact.email}`} className="break-all py-2 underline underline-offset-4 focus-visible:outline-ink">{contact.email}</a>
          <div className="flex flex-wrap gap-5">
            {contact.socials.map((social) => (
              <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" className="py-3 uppercase tracking-widest focus-visible:outline-ink">{social.label} ↗</a>
            ))}
          </div>
        </div>
      </div>
    </dialog>
  )
}
