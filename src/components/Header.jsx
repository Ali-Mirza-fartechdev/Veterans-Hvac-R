import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { gsap, prefersReduced } from '../lib/motion'
import { onScroll, state } from '../lib/scroll'
import { site, mainNav } from '../data/site'
import Icon from './Icon'
import { TLink, Button } from './UI'

export default function Header() {
  const { pathname } = useLocation()
  const [hidden, setHidden] = useState(false)
  const [compact, setCompact] = useState(false)
  const [menu, setMenu] = useState(false)
  const bar = useRef(null)
  const menuRef = useRef(null)

  // compact after 40px, hide on scroll down, show on scroll up, progress hairline
  useEffect(() => {
    return onScroll((s) => {
      setCompact(s.y > 40)
      if (s.y < 160) setHidden(false)
      else if (s.dir > 0 && s.velocity > 0.5) setHidden(true)
      else if (s.dir < 0 && s.velocity < -0.5) setHidden(false)
      if (bar.current) bar.current.style.transform = `scaleX(${s.progress || 0})`
    })
  }, [])

  useEffect(() => { setMenu(false) }, [pathname])
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && setMenu(false)
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [])

  // mobile menu choreography + scroll lock
  useEffect(() => {
    const el = menuRef.current
    document.documentElement.classList.toggle('menu-open', menu)
    state.lenis && (menu ? state.lenis.stop() : state.lenis.start())
    if (!el || prefersReduced()) return
    if (menu) {
      gsap.set(el, { display: 'flex' })
      gsap.fromTo(el, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 0.75, ease: 'vdInOut' })
      gsap.fromTo(el.querySelectorAll('[data-m]'), { yPercent: 120, rotate: 4 }, { yPercent: 0, rotate: 0, duration: 1, ease: 'back.out(1.8)', stagger: 0.07, delay: 0.3 })
    } else {
      gsap.to(el, { clipPath: 'inset(0 0 100% 0)', duration: 0.5, ease: 'vdInOut', onComplete: () => gsap.set(el, { display: 'none' }) })
    }
  }, [menu])

  return (
    <header className={`hdr ${hidden && !menu ? 'is-hidden' : ''} ${compact ? 'is-compact' : ''} ${menu ? 'is-menu' : ''}`}>
      <div className="hdr__util">
        <div className="wrap hdr__util-in">
          <p className="hdr__util-l">
            <span><Icon name="pin" size={12} /> Servicing {site.area}</span>
            <i>/</i>
            <span className="hdr__area">Air Conditioning · Heating · Refrigeration · Ventilation</span>
          </p>
          <a className="hdr__util-phone" href={`tel:${site.tel}`}><Icon name="phone" size={11} /> {site.phone}</a>
        </div>
      </div>

      <div className="hdr__main">
        <div className="wrap hdr__main-in">
          <TLink to="/" className="logo" aria-label="Veterans HVAC/R — home">
            <img className="logo__img" src="/images/mark.png" alt="" width="56" height="39" />
            <span className="logo__t">
              <span className="logo__name">VETERANS <b>HVAC/R</b></span>
              <span className="logo__sub">Engineered for Comfort. Built by Veterans.</span>
            </span>
          </TLink>

          <nav className="nav" aria-label="Primary">
            {mainNav.map((n) => {
              const active = n.match.includes(pathname)
              return (
                <div key={n.label} className="nav__item">
                  <TLink to={n.to} className={`nav__link ${active ? 'is-active' : ''}`} aria-current={active ? 'page' : undefined}>
                    <span className="nav__roll"><span>{n.label}</span><span aria-hidden="true">{n.label}</span></span>
                  </TLink>
                </div>
              )
            })}
          </nav>

          <div className="hdr__right">
            <a className="hdr__line" href={`tel:${site.tel}`}>
              <small>Main office</small>
              <b>{site.phone}</b>
            </a>
            <Button to="/#schedule" variant="dark" className="hdr__cta">Drop us a line!</Button>
            <button className="burger" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} onClick={() => setMenu((m) => !m)} type="button">
              <i /><i />
            </button>
          </div>
        </div>
        <div ref={bar} className="hdr__progress" />
      </div>

      <div ref={menuRef} className="mmenu" style={{ display: 'none' }}>
        <div className="mmenu__in">
          <nav aria-label="Mobile">
            {mainNav.map((n, i) => (
              <div className="mmenu__row" key={n.to}>
                <TLink to={n.to} data-m><span className="mono">{String(i + 1).padStart(2, '0')}</span>{n.label}</TLink>
              </div>
            ))}
          </nav>
          <div className="mmenu__foot">
            <a href={`tel:${site.tel}`} className="mmenu__phone">{site.phone}</a>
            <p>Main Office · Off-Site {site.phone2}</p>
            <p>{site.email}</p>
          </div>
        </div>
      </div>
    </header>
  )
}
