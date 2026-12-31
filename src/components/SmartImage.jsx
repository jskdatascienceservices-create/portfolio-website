import { useState } from 'react'
import { ui } from '../data/content'

export default function SmartImage({ image, variant = 'primary', className = '' }) {
  const [failedSource, setFailedSource] = useState(null)
  if (image?.src && failedSource !== image.src) {
    return (
      <img src={image.src} alt={image.label || ''} loading="lazy" decoding="async"
        onError={() => setFailedSource(image.src)}
        className={`h-full w-full object-cover ${className}`} />
    )
  }
  const alternate = variant === 'secondary'
  return (
    <div role="img" aria-label={`${ui.imagePlaceholder}: ${image?.label || ui.placeholderFallback}`}
      className={`relative flex h-full w-full items-center justify-center overflow-hidden ${alternate ? 'bg-[#241a16]' : 'bg-ink-soft'} ${className}`}>
      <div aria-hidden="true" className={`absolute h-[74%] w-[105%] rotate-[-28deg] rounded-[50%] border ${alternate ? 'border-flare/35' : 'border-bone/10'}`} />
      <div aria-hidden="true" className={`absolute h-[58%] w-[82%] rotate-[-28deg] rounded-[50%] border ${alternate ? 'border-flare/20' : 'border-bone/5'}`} />
      <span aria-hidden="true" className="absolute inset-4 border border-bone/10" />
      <span aria-hidden="true" className="absolute bottom-4 right-4 h-4 w-4 border-b border-r border-flare" />
      <div className="relative mx-8 max-w-64 bg-ink/80 px-5 py-4 text-center">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-flare">{ui.imagePlaceholder}</p>
        <p className="mt-3 font-mono text-[11px] leading-relaxed text-bone-dim">{image?.label || ui.placeholderFallback}</p>
      </div>
    </div>
  )
}
