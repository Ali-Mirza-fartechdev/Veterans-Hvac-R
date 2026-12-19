import { useEffect, useRef } from 'react'
import { gsap, isFinePointer, prefersReduced } from '../lib/motion'

/**
 * 3D parallax stage: layers sit at different Z depths inside a perspective container.
 * The pointer rotates the plane and each layer slides by its depth, so the watermark logo,
 * owner photo and info chips separate like real objects. Touch devices get a gentle idle drift.
 */
export default function Hero3D({ photo, alt, chips = [] }) {
  const stage = useRef(null)
  useEffect(() => {
    const el = stage.current
    if (!el || prefersReduced()) return
    const plane = el.querySelector('.h3d__plane')
    const layers = [...el.querySelectorAll('[data-z]')]
    const phone = window.matchMedia('(max-width: 767px)').matches
    layers.forEach((l) => gsap.set(l, { z: phone ? 0 : parseFloat(l.dataset.z) }))
    const ctx = gsap.context(() => {
      // intro: layers fly in from depth with overshoot
      gsap.from(layers, { z: phone ? 0 : -260, y: phone ? 24 : 0, opacity: 0, duration: 1.4, ease: 'back.out(1.5)', stagger: 0.1, delay: window.__vdReady ? 0.2 : 1.4 })
      // idle float for chips
      el.querySelectorAll('.h3d__chip').forEach((c, i) => gsap.to(c, { y: i % 2 ? 8 : -8, duration: 2.6 + i * 0.4, ease: 'sine.inOut', yoyo: true, repeat: -1 }))
    }, el)
    if (!isFinePointer()) {
      const t = gsap.to(plane, { rotationY: 6, rotationX: -3, duration: 5, ease: 'sine.inOut', yoyo: true, repeat: -1 })
      return () => { t.kill(); ctx.revert() }
    }
    const ry = gsap.quickTo(plane, 'rotationY', { duration: 0.9, ease: 'power3.out' })
    const rx = gsap.quickTo(plane, 'rotationX', { duration: 0.9, ease: 'power3.out' })
    const movers = layers.map((l) => ({ x: gsap.quickTo(l, 'x', { duration: 1, ease: 'power3.out' }), y: gsap.quickTo(l, 'y', { duration: 1, ease: 'power3.out' }), d: parseFloat(l.dataset.z), chip: l.classList.contains('h3d__chip') }))
    const move = (e) => {
      const nx = e.clientX / window.innerWidth - 0.5
      const ny = e.clientY / window.innerHeight - 0.5
      ry(nx * 16); rx(-ny * 12)
      movers.forEach((m) => { m.x(nx * m.d * 0.35); if (!m.chip) m.y(ny * m.d * 0.25) })
    }
    window.addEventListener('pointermove', move)
    return () => { window.removeEventListener('pointermove', move); ctx.revert() }
  }, [])

  return (
    <div className="h3d" ref={stage}>
      <div className="h3d__plane">
        <img className="h3d__mark" data-z="-140" src="/images/mark.png" alt="" aria-hidden="true" />
        <div className="h3d__ring" data-z="-70" aria-hidden="true" />
        <figure className="h3d__photo" data-z="0">
          <img src={photo} alt={alt} fetchPriority="high" decoding="async" />
        </figure>
        {chips.map((c, i) => (
          <div key={c.text} className={`h3d__chip h3d__chip--${i + 1}`} data-z={70 + i * 45}>
            <b>{c.big}</b><span>{c.text}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
