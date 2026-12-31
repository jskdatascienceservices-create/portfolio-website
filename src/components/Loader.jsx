import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import Monogram from './Monogram'
import { ui } from '../data/content'

// A brief intro counter, not a claim about bytes downloaded. A timeout keeps
// slow or suspended animation frames from trapping the visitor behind it.
export default function Loader({ onComplete }) {
  const root = useRef(null)
  const number = useRef(null)
  const bar = useRef(null)

  useLayoutEffect(() => {
    const counter = { value: 0 }
    const fallback = setTimeout(onComplete, 3200)
    const ctx = gsap.context(() => {
      gsap.set(bar.current, { scaleX: 0 })
      gsap.timeline({ onComplete })
        .to(counter, {
          value: 100, duration: 1.15, ease: 'power2.inOut',
          onUpdate: () => {
            number.current.textContent = String(Math.round(counter.value)).padStart(3, '0')
            gsap.set(bar.current, { scaleX: counter.value / 100 })
          },
        })
        .to(root.current, { yPercent: -100, duration: 0.7, ease: 'power4.inOut' }, '+=0.12')
    }, root)
    return () => { clearTimeout(fallback); ctx.revert() }
  }, [onComplete])

  return (
    <div ref={root} data-loader role="status" aria-label={ui.loader} className="fixed inset-0 z-[100] flex flex-col justify-between bg-ink px-6 py-6 md:px-10 md:py-8">
      <div className="flex items-center justify-between">
        <Monogram size={36} />
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-bone-dim">{ui.loader}</span>
      </div>
      <div aria-hidden="true">
        <div className="flex items-end justify-between">
          <span ref={number} className="font-display text-[24vw] leading-none md:text-[18vw]">000</span>
          <span className="mb-7 font-mono text-flare">%</span>
        </div>
        <div className="mt-6 h-px bg-ink-line"><div ref={bar} className="h-full origin-left bg-flare" /></div>
      </div>
    </div>
  )
}
