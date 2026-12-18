import { useEffect, useRef, useState } from 'react'
import { gsap, prefersReduced } from '../lib/motion'
import { state } from '../lib/scroll'
import { site } from '../data/site'
import Icon from './Icon'
import InquiryForm from './InquiryForm'

/** "Drop us a line!" slide-over — opened by any link to /#schedule */
export default function ScheduleDialog() {
  const [open, setOpen] = useState(false)
  const root = useRef(null)
  const panel = useRef(null)

  useEffect(() => {
    const o = () => setOpen(true)
    const k = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('vd:schedule', o)
    window.addEventListener('keydown', k)
    return () => { window.removeEventListener('vd:schedule', o); window.removeEventListener('keydown', k) }
  }, [])

  useEffect(() => {
    const el = root.current
    if (!el) return
    state.lenis && (open ? state.lenis.stop() : state.lenis.start())
    if (open) {
      gsap.set(el, { display: 'block' })
      if (prefersReduced()) return
      gsap.fromTo(el.querySelector('.dlg__scrim'), { opacity: 0 }, { opacity: 1, duration: 0.5 })
      gsap.fromTo(panel.current, { xPercent: 100 }, { xPercent: 0, duration: 1, ease: 'back.out(1.1)' })
      gsap.fromTo(el.querySelectorAll('.inq > *'), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'back.out(1.6)', stagger: 0.05, delay: 0.25 })
      el.querySelector('input')?.focus({ preventScroll: true })
    } else if (!prefersReduced()) {
      gsap.to(panel.current, { xPercent: 100, duration: 0.6, ease: 'vdInOut' })
      gsap.to(el.querySelector('.dlg__scrim'), { opacity: 0, duration: 0.5, onComplete: () => gsap.set(el, { display: 'none' }) })
    } else gsap.set(el, { display: 'none' })
  }, [open])

  return (
    <div ref={root} className="dlg" style={{ display: 'none' }} role="dialog" aria-modal="true" aria-label="Drop us a line">
      <div className="dlg__scrim" onClick={() => setOpen(false)} />
      <div ref={panel} className="dlg__panel">
        <button className="dlg__x" onClick={() => setOpen(false)} aria-label="Close" type="button"><Icon name="close" size={18} /></button>
        <h2>Inquiries</h2>
        <p className="dlg__lead">Contact Veterans HVAC for all your HVAC needs for both your business and home. Prefer to talk? Call <a href={`tel:${site.tel}`}>{site.phone}</a>.</p>
        <InquiryForm tone="light" />
      </div>
    </div>
  )
}
