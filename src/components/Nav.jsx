import { useEffect, useState } from 'react'
import Monogram from './Monogram'
import { meta, ui } from '../data/content'
import { scrollToId } from '../lib/scroll'

export default function Nav({ menuOpen, onToggleMenu }) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 40)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b ${scrolled ? 'border-ink-line bg-ink/90 backdrop-blur-md' : 'border-transparent'}`}>
      <div className="flex items-center justify-between px-6 py-4 md:px-10">
        <a href="#top" onClick={(event) => { event.preventDefault(); scrollToId('#top', { offset: 0 }) }} aria-label={`${meta.name} — ${ui.home}`} className="flex min-h-11 min-w-11 items-center">
          <Monogram size={36} />
        </a>
        <button type="button" aria-haspopup="dialog" aria-controls="site-menu" aria-expanded={menuOpen} aria-label={ui.openMenu} onClick={onToggleMenu} className="flex min-h-11 items-center gap-4 border border-bone/30 bg-ink/60 px-4 font-mono text-[11px] uppercase tracking-[0.2em]">
          {ui.menu}
          <span aria-hidden="true" className="flex w-5 flex-col gap-1.5">
            <span className="h-px bg-bone" /><span className="h-px bg-bone" />
          </span>
        </button>
      </div>
    </header>
  )
}
