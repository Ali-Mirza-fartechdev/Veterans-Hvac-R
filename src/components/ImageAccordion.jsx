import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap, prefersReduced } from '../lib/motion'
import { TLink } from './UI'
import Icon from './Icon'

/**
 * Image accordion, panels expand on hover / focus / tap with an overshoot ease.
 * Horizontal on desktop, vertical on mobile (CSS switches the axis; flex-grow does the rest).
 * items: [{ title, text, img, alt, to?, cta? }]
 */
export default function ImageAccordion({ items, initial = 0, className = '' }) {
  const [active, setActive] = useState(initial)
  const root = useRef(null)
  const first = useRef(true)
  const activeRef = useRef(initial)
  const GROW = 5

  const sizes = (panels, idx) => {
    const phone = window.matchMedia('(max-width: 767px)').matches
    return phone
      ? { flexGrow: 0, flexShrink: 0, height: (i) => (i === idx ? Math.min(400, Math.round(window.innerWidth * 1.02)) : 64) }
      : { flexGrow: (i) => (i === idx ? GROW : 1), flexShrink: 1, height: 'auto' }
  }

  useLayoutEffect(() => {
    const panels = root.current.querySelectorAll('.acc__panel')
    const apply = () => gsap.set(panels, sizes(panels, activeRef.current))
    apply()
    const mq = window.matchMedia('(max-width: 767px)')
    mq.addEventListener('change', apply)
    return () => mq.removeEventListener('change', apply)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const panels = root.current.querySelectorAll('.acc__panel')
    activeRef.current = active
    if (first.current) { first.current = false; return }
    if (prefersReduced()) { gsap.set(panels, sizes(panels, active)); return }
    gsap.to(panels, { ...sizes(panels, active), duration: 1, ease: 'back.out(1.35)', overwrite: 'auto' })
    const p = panels[active]
    gsap.fromTo(p.querySelector('.acc__img'), { scale: 1.14 }, { scale: 1, duration: 1.4, ease: 'power3.out', overwrite: 'auto' })
    gsap.fromTo(p.querySelectorAll('.acc__body > *'), { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'back.out(1.8)', stagger: 0.08, delay: 0.18, overwrite: 'auto' })
  }, [active])

  return (
    <div className={`acc ${className}`} ref={root} data-reveal>
      {items.map((it, i) => {
        const on = i === active
        return (
          <article
            key={it.title}
            className={`acc__panel ${on ? 'is-active' : ''}`}
            onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(i)}
          >
            <img className="acc__img" src={it.img} alt={it.alt || ''} loading="lazy" decoding="async" />
            <span className="acc__shade" />
            <button className="acc__head" type="button" aria-expanded={on} onClick={() => setActive(i)} onFocus={() => setActive(i)}>
              <span className="acc__title">{it.title}</span>
              <span className="acc__plus" aria-hidden="true"><i /><i /></span>
            </button>
            <div className="acc__body" aria-hidden={!on}>
              <p>{it.text}</p>
              {it.to && (
                <TLink to={it.to} className="acc__cta" tabIndex={on ? 0 : -1}>
                  {it.cta || 'Learn more'} <Icon name="arrow" size={14} />
                </TLink>
              )}
            </div>
          </article>
        )
      })}
    </div>
  )
}
