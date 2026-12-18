import { useEffect, useRef } from 'react'
import { gsap, isFinePointer, prefersReduced } from '../lib/motion'

/** Shared liquid-distortion SVG filter (mounted once in App). */
export function LiquidDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <filter id="liquid" x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
        <feTurbulence id="liq-turb" type="fractalNoise" baseFrequency="0.008 0.016" numOctaves="2" seed="4" result="n" />
        <feDisplacementMap id="liq-map" in="SourceGraphic" in2="n" scale="0" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
  )
}

function liquidPulse(el) {
  const map = document.getElementById('liq-map')
  const turb = document.getElementById('liq-turb')
  if (!map || !turb) return
  el.classList.add('is-liquid')
  const o = { s: 0, f: 0.008 }
  gsap.killTweensOf(o)
  gsap
    .timeline({ onComplete: () => el.classList.remove('is-liquid') })
    .to(o, { s: 46, f: 0.014, duration: 0.35, ease: 'power2.out', onUpdate: () => { map.setAttribute('scale', o.s); turb.setAttribute('baseFrequency', `${o.f} ${o.f * 2}`) } })
    .to(o, { s: 0, f: 0.008, duration: 1.3, ease: 'elastic.out(1, 0.35)', onUpdate: () => { map.setAttribute('scale', o.s); turb.setAttribute('baseFrequency', `${o.f} ${o.f * 2}`) } })
}

/**
 * Real photograph in a frame:
 *  - clip-path reveal + settle (data-reveal="clip")
 *  - scroll parallax on the image inside the frame
 *  - liquid ripple on hover (fine pointers)
 *  - optional pointer tilt (3D)
 */
export default function Photo({ src, alt, className = '', ratio, parallax = 0.06, liquid = true, tilt = false, reveal = true, priority = false, children, style }) {
  const frame = useRef(null)
  useEffect(() => {
    const el = frame.current
    if (!el || prefersReduced() || !isFinePointer()) return
    const cleanups = []
    if (liquid) {
      const h = () => liquidPulse(el.querySelector('.photo__clip'))
      el.addEventListener('pointerenter', h)
      cleanups.push(() => el.removeEventListener('pointerenter', h))
    }
    if (tilt) {
      const rx = gsap.quickTo(el, 'rotationX', { duration: 0.7, ease: 'power3.out' })
      const ry = gsap.quickTo(el, 'rotationY', { duration: 0.7, ease: 'power3.out' })
      gsap.set(el, { transformPerspective: 1100 })
      const m = (e) => {
        const r = el.getBoundingClientRect()
        ry(((e.clientX - r.left) / r.width - 0.5) * 10)
        rx(-((e.clientY - r.top) / r.height - 0.5) * 8)
      }
      const l = () => { rx(0); ry(0) }
      el.addEventListener('pointermove', m)
      el.addEventListener('pointerleave', l)
      cleanups.push(() => { el.removeEventListener('pointermove', m); el.removeEventListener('pointerleave', l) })
    }
    return () => cleanups.forEach((c) => c())
  }, [liquid, tilt])

  return (
    <figure ref={frame} className={`photo ${className}`} style={{ ...(ratio ? { aspectRatio: ratio } : null), ...style }} data-reveal={reveal ? 'clip' : undefined}>
      <div className="photo__clip">
        <div className="photo__inner" data-clip-inner>
          <img src={src} alt={alt} loading={priority ? 'eager' : 'lazy'} decoding="async" data-parallax={parallax || undefined} />
        </div>
      </div>
      {children}
    </figure>
  )
}
