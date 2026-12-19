import { useEffect, useRef } from 'react'
import { gsap, isFinePointer, prefersReduced } from '../lib/motion'
import { Button } from './UI'
import Icon from './Icon'
import { site } from '../data/site'

/** Cards that tilt in 3D toward the pointer and pop in with overshoot */
export function TiltCards({ items, tone = 'light', cols = 3, numbered = false }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el || prefersReduced() || !isFinePointer()) return
    const cards = [...el.querySelectorAll('.tcard')]
    const cleanups = cards.map((c) => {
      gsap.set(c, { transformPerspective: 900 })
      const rx = gsap.quickTo(c, 'rotationX', { duration: 0.6, ease: 'power3.out' })
      const ry = gsap.quickTo(c, 'rotationY', { duration: 0.6, ease: 'power3.out' })
      const sc = gsap.quickTo(c, 'scale', { duration: 0.6, ease: 'back.out(2.4)' })
      const m = (e) => { const r = c.getBoundingClientRect(); ry(((e.clientX - r.left) / r.width - 0.5) * 14); rx(-((e.clientY - r.top) / r.height - 0.5) * 12); sc(1.03); c.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`); c.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`) }
      const l = () => { rx(0); ry(0); sc(1) }
      c.addEventListener('pointermove', m); c.addEventListener('pointerleave', l)
      return () => { c.removeEventListener('pointermove', m); c.removeEventListener('pointerleave', l) }
    })
    return () => cleanups.forEach((f) => f())
  }, [])
  return (
    <div className={`tcards tcards--${tone} tcards--${cols}`} ref={ref} data-stagger="0.09">
      {items.map((it, i) => {
        const [t, d] = Array.isArray(it) ? it : [it.title, it.text]
        return (
          <article className="tcard" key={t}>
            <span className="tcard__no">{numbered ? String(i + 1).padStart(2, '0') : <Icon name="check" size={16} stroke={2} />}</span>
            <h3>{t}</h3>
            <p>{d}</p>
            <i className="tcard__glow" aria-hidden="true" />
          </article>
        )
      })}
    </div>
  )
}

/** Full-bleed photo band: image parallaxes behind kinetic type */
export function ParallaxBand({ img, alt = '', title = 'Engineered for Comfort. Built by Veterans.', text, actions = true }) {
  return (
    <section className="pband">
      <div className="pband__bg"><img src={img} alt={alt} loading="lazy" decoding="async" data-parallax="0.14" /></div>
      <div className="wrap pband__in">
        <h2 className="h2 h2--light" data-split="kinetic" data-skew>{title}</h2>
        {text && <p className="lead lead--light" data-reveal>{text}</p>}
        {actions && (
          <div className="pband__btns" data-reveal data-delay="0.1">
            <Button to="/#schedule" variant="light">Free Estimate</Button>
            <Button href={`tel:${site.tel}`} variant="ghost-light" icon="phone">{site.phone}</Button>
          </div>
        )}
      </div>
    </section>
  )
}

/** Bulleted check list (signs, communities, etc.) */
export function CheckList({ items }) {
  return (
    <ul className="checks" data-stagger="0.07">
      {items.map((t) => (
        <li key={t}><span><Icon name="check" size={14} stroke={2.2} /></span>{t}</li>
      ))}
    </ul>
  )
}
