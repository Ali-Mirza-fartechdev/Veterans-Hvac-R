import { useEffect, useRef } from 'react'
import { SplitText, gsap, ScrollTrigger, prefersReduced } from '../lib/motion'
import { scrollToTarget } from '../lib/scroll'
import { site, footerCols } from '../data/site'
import Icon from './Icon'
import { TLink, Button } from './UI'

export default function Footer() {
  const root = useRef(null)
  const mark = useRef(null)
  const ring = useRef(null)

  useEffect(() => {
    const el = root.current
    if (!el || prefersReduced()) return
    let ctx
    document.fonts.ready.then(() => {
      ctx = gsap.context(() => {
        const split = SplitText.create(mark.current, { type: 'chars' })
        gsap.from(split.chars, {
          yPercent: 115, rotate: 6, duration: 1.3, ease: 'back.out(1.8)', stagger: 0.04,
          scrollTrigger: { trigger: mark.current, start: 'top 98%', once: true },
        })
        gsap.fromTo(el.querySelectorAll('.ft__col'), { opacity: 0, y: 40, scale: 0.95 }, {
          opacity: 1, y: 0, scale: 1, duration: 1, ease: 'back.out(1.6)', stagger: 0.08,
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
        })
        ScrollTrigger.create({
          start: 0, end: 'max',
          onUpdate: (s) => ring.current && (ring.current.style.strokeDashoffset = 126 * (1 - s.progress)),
        })
      }, el)
    })
    return () => ctx && ctx.revert()
  }, [])

  return (
    <footer className="ft" ref={root}>
      <div className="wrap">
        <div className="ft__grid">
          <div className="ft__col ft__brand">
            <img className="ft__logo-img" src="/images/mark.png" alt="" width="84" height="58" />
            <p className="ft__logo">VETERANS HVAC/R</p>
            <p className="ft__tag">{site.tagline}</p>
            <p className="ft__about">Air Conditioning · Heating · Refrigeration · Ventilation. Veteran-owned HVAC/R service for your business and home, servicing {site.area}.</p>
          </div>

          {footerCols.map((c) => (
            <div className="ft__col" key={c.title}>
              <h3 className="ft__h">{c.title}</h3>
              <ul>
                {c.links.map(([t, to]) => (
                  <li key={t}><TLink to={to} className="ft__link"><span>{t}</span></TLink></li>
                ))}
              </ul>
            </div>
          ))}

          <div className="ft__col">
            <h3 className="ft__h">Contact</h3>
            <p className="ft__addr">{site.location}</p>
            <p className="ft__h2">Email</p>
            <a className="ft__small ft__mail" href={`mailto:${site.email}`}>{site.email}</a>
            <p className="ft__h2">Main Office</p>
            <a className="ft__phone" href={`tel:${site.tel}`}>{site.phone}</a>
            <p className="ft__h2">Off-Site</p>
            <a className="ft__phone" href={`tel:${site.tel2}`}>{site.phone2}</a>
            <div className="ft__actions">
              <Button to="/#schedule" variant="light" className="ft__btn">Drop us a line!</Button>
              <a className="ft__ig" href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label="Veterans HVAC/R on Instagram"><Icon name="instagram" size={18} /></a>
            </div>
          </div>
        </div>

        <div className="ft__legal">
          <p>Copyright © {new Date().getFullYear()} Veterans HVAC/R - All Rights Reserved.</p>
        </div>
      </div>

      <div className="ft__mark-wrap" aria-hidden="true">
        <p ref={mark} className="ft__mark">Veterans HVAC/R</p>
      </div>

      <button className="totop" onClick={() => scrollToTarget(0, { duration: 1.8 })} aria-label="Back to top" type="button">
        <svg viewBox="0 0 44 44" width="44" height="44"><circle cx="22" cy="22" r="20" className="totop__bg" /><circle ref={ring} cx="22" cy="22" r="20" className="totop__ring" strokeDasharray="126" strokeDashoffset="126" /></svg>
        <Icon name="arrowUp" size={16} />
      </button>
    </footer>
  )
}
