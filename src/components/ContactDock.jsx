import { useEffect, useRef } from 'react'
import { gsap, isFinePointer, prefersReduced } from '../lib/motion'
import { site } from '../data/site'
import Icon from './Icon'

export const contactItems = [
  { k: 'mail', label: 'Email us', sub: site.email, href: `mailto:${site.email}`, icon: 'mail' },
  { k: 'ig', label: 'Instagram', sub: 'Follow us', href: site.instagram, icon: 'instagram', external: true },
  { k: 'tel', label: 'Main Office', sub: site.phone, href: `tel:${site.tel}`, icon: 'phone' },
  { k: 'tel2', label: 'Off Site', sub: site.phone2, href: `tel:${site.tel2}`, icon: 'phone' },
]

const openEstimate = () => window.dispatchEvent(new Event('vd:schedule'))

/** Floating bottom-right dock: email, Instagram, both phone lines and Free Estimate. Icons magnify as the cursor nears. */
export default function ContactDock() {
  const root = useRef(null)
  useEffect(() => {
    const el = root.current
    if (!el) return
    if (!prefersReduced()) {
      gsap.fromTo(el, { y: 120, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, ease: 'back.out(1.6)', delay: window.__vdReady ? 0.3 : 2.2, clearProps: 'opacity,transform' })
    }
    if (prefersReduced() || !isFinePointer()) return
    const items = [...el.querySelectorAll('.dock__i')]
    const to = items.map((i) => ({ s: gsap.quickTo(i, 'scale', { duration: 0.45, ease: 'back.out(2.2)' }), y: gsap.quickTo(i, 'y', { duration: 0.45, ease: 'back.out(2.2)' }) }))
    const move = (e) => items.forEach((it, n) => {
      const r = it.getBoundingClientRect()
      const dist = Math.abs(e.clientX - (r.left + r.width / 2))
      const k = Math.exp(-((dist / 62) ** 2))
      to[n].s(1 + k * 0.62); to[n].y(-k * 14)
    })
    const leave = () => to.forEach((t) => { t.s(1); t.y(0) })
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave) }
  }, [])

  return (
    <aside className="dock" ref={root} aria-label="Quick contact">
      <ul className="dock__bar">
        {contactItems.map((c) => (
          <li key={c.k}>
            <a className="dock__i" href={c.href} aria-label={`${c.label}: ${c.sub}`} {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
              <Icon name={c.icon} size={21} />
              <span className="dock__tip"><b>{c.label}</b><small>{c.sub}</small></span>
            </a>
          </li>
        ))}
        <li>
          <button type="button" className="dock__i dock__i--cta" onClick={openEstimate} aria-label="Free estimate">
            <Icon name="file" size={22} />
            <span className="dock__tip dock__tip--on"><b>Free estimate</b></span>
          </button>
        </li>
      </ul>
    </aside>
  )
}

/** Same icon language for any socials / numbers / email row (footer, contact page) */
export function IconRow({ className = '' }) {
  return (
    <ul className={`icorow ${className}`}>
      {contactItems.map((c) => (
        <li key={c.k}>
          <a className="ico" href={c.href} aria-label={`${c.label}: ${c.sub}`} {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
            <Icon name={c.icon} size={19} />
            <span className="ico__tip"><b>{c.label}</b><small>{c.sub}</small></span>
          </a>
        </li>
      ))}
    </ul>
  )
}
