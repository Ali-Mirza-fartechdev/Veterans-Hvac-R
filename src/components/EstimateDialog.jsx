import { useEffect, useRef, useState } from 'react'
import { gsap, prefersReduced } from '../lib/motion'
import { state } from '../lib/scroll'
import { site } from '../data/site'
import { LOOKING_FOR, SIZES, WHEN, PROPERTY, CALL_TIMES } from '../data/estimate'
import { sendEstimate, validPhone, validZip, validEmail } from '../lib/estimate'
import Icon from './Icon'

const EMPTY = { service: '', name: '', phone: '', zip: '', size: '', when: '', type: '', email: '', callTime: 'Anytime', notes: '', list: false }

function Opts({ options, value, onChange, optional }) {
  return (
    <div className="opts">
      {options.map((o) => (
        <button key={o} type="button" className={`opt ${value === o ? 'is-on' : ''}`} aria-pressed={value === o} onClick={() => onChange(optional && value === o ? '' : o)}>
          <span>{o}</span>
          {value === o && <Icon name="check" size={16} stroke={2} />}
        </button>
      ))}
    </div>
  )
}

/** 3-step "Get Your Free Estimate" popup, opened by any link to /#schedule or the dock button */
export default function EstimateDialog() {
  const [open, setOpen] = useState(false)
  const [step, setStep] = useState(1)
  const [d, setD] = useState(EMPTY)
  const [err, setErr] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const root = useRef(null)
  const panel = useRef(null)
  const body = useRef(null)
  const dir = useRef(1)
  const set = (k) => (v) => { setD((p) => ({ ...p, [k]: v })); setErr((p) => ({ ...p, [k]: '' })) }
  const input = (k) => ({ value: d[k], onChange: (e) => set(k)(e.target.value) })

  useEffect(() => {
    const o = () => { setStatus((s) => (s === 'sent' ? 'idle' : s)); setStep((s) => (status === 'sent' ? 1 : s)); setOpen(true) }
    const k = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('vd:schedule', o)
    window.addEventListener('keydown', k)
    return () => { window.removeEventListener('vd:schedule', o); window.removeEventListener('keydown', k) }
  }, [status])

  // open / close choreography
  useEffect(() => {
    const el = root.current
    document.documentElement.classList.toggle('est-open', open)
    state.lenis && (open ? state.lenis.stop() : state.lenis.start())
    if (open) {
      gsap.set(el, { display: 'flex' })
      if (!prefersReduced()) {
        gsap.fromTo(el.querySelector('.est__scrim'), { opacity: 0 }, { opacity: 1, duration: 0.4 })
        gsap.fromTo(panel.current, { y: 60, scale: 0.9, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.9, ease: 'back.out(1.6)' })
      }
      setTimeout(() => el.querySelector('input')?.focus({ preventScroll: true }), 350)
    } else if (!prefersReduced() && el.style.display !== 'none') {
      gsap.to(panel.current, { y: 30, scale: 0.96, opacity: 0, duration: 0.35, ease: 'power2.in' })
      gsap.to(el.querySelector('.est__scrim'), { opacity: 0, duration: 0.35, onComplete: () => gsap.set(el, { display: 'none' }) })
    } else gsap.set(el, { display: 'none' })
  }, [open])

  // step choreography (slide + overshoot)
  useEffect(() => {
    if (!open || prefersReduced() || !body.current) return
    gsap.fromTo(body.current.children, { x: 36 * dir.current, opacity: 0 }, { x: 0, opacity: 1, duration: 0.7, ease: 'back.out(1.5)', stagger: 0.045, clearProps: 'transform' })
    body.current.scrollTop = 0
  }, [step, status, open])

  const validate = () => {
    const e = {}
    if (step === 1) {
      if (!d.service) e.service = 'Please choose what you are looking for.'
      if (!d.name.trim()) e.name = 'Please enter your name.'
      if (!validPhone(d.phone)) e.phone = 'Please enter a phone number we can reach you at.'
    }
    if (step === 2) {
      if (!validZip(d.zip)) e.zip = 'Please enter a 5 digit ZIP code.'
      if (!d.size) e.size = 'Please choose a project size.'
    }
    if (step === 3 && !validEmail(d.email)) e.email = 'That email doesn’t look right.'
    setErr(e)
    if (Object.keys(e).length && !prefersReduced()) gsap.fromTo(body.current, { x: -8 }, { x: 0, duration: 0.6, ease: 'elastic.out(1, 0.25)' })
    return !Object.keys(e).length
  }

  const next = async () => {
    if (!validate()) return
    if (step < 3) { dir.current = 1; setStep(step + 1); return }
    setStatus('sending')
    try { await sendEstimate(d); setStatus('sent'); setD(EMPTY); setStep(1) } catch { setStatus('error') }
  }
  const back = () => { dir.current = -1; setStep(step - 1) }
  const progress = status === 'sent' ? 1 : step / 3

  return (
    <div ref={root} className="est" data-lenis-prevent style={{ display: 'none' }} role="dialog" aria-modal="true" aria-label="Get your free estimate">
      <div className="est__scrim" onClick={() => setOpen(false)} />
      <div ref={panel} className="est__panel">
        <header className="est__head">
          {step > 1 && status !== 'sent' ? <button className="est__back" onClick={back} aria-label="Back" type="button"><Icon name="back" size={20} /></button> : null}
          <h2>Get Your Free Estimate</h2>
          <button className="est__x" onClick={() => setOpen(false)} aria-label="Close" type="button"><Icon name="close" size={18} /></button>
        </header>
        <div className="est__bar"><i style={{ '--p': progress }} /></div>

        {status === 'sent' ? (
          <>
            <div className="est__body est__done" ref={body} data-lenis-prevent>
              <span className="est__check"><svg viewBox="0 0 24 24" width="34" height="34"><path d="M5 12.5l4.5 4.5L19 7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
              <h3>{site.formEndpoint ? 'Request received, thank you!' : 'Almost done, send the email'}</h3>
              <p>{site.formEndpoint ? 'Veterans HVAC/R will review your request and contact you soon.' : 'Your email app should have opened with your request ready to send. Hit send and we will contact you soon.'}</p>
              <p>Need us sooner? Call <a href={`tel:${site.tel}`}>{site.phone}</a>.</p>
            </div>
            <footer className="est__foot"><button className="est__primary" type="button" onClick={() => setOpen(false)}>Close</button></footer>
          </>
        ) : (
          <>
            <ol className="est__dots" aria-hidden="true">
              {[1, 2, 3].map((n) => <li key={n} className={n <= step ? 'is-on' : ''} />)}
            </ol>
            <div className="est__body" ref={body} key={step} data-lenis-prevent>
              <p className="est__step">Step {step} of 3</p>

              {step === 1 && (
                <>
                  <fieldset><legend>What are you looking for?</legend>
                    <Opts options={LOOKING_FOR} value={d.service} onChange={set('service')} />
                    {err.service && <p className="est__err">{err.service}</p>}
                  </fieldset>
                  <label className="est__f"><span>Your name</span><input {...input('name')} placeholder="First & Last" autoComplete="name" />{err.name && <em className="est__err">{err.name}</em>}</label>
                  <label className="est__f"><span>Phone</span><input {...input('phone')} type="tel" inputMode="tel" placeholder="Best number to reach you" autoComplete="tel" />{err.phone && <em className="est__err">{err.phone}</em>}<small>Veterans HVAC/R will review your request and contact you</small></label>
                </>
              )}

              {step === 2 && (
                <>
                  <label className="est__f"><span>ZIP Code</span><input {...input('zip')} inputMode="numeric" maxLength={5} placeholder="5 digit ZIP" autoComplete="postal-code" />{err.zip && <em className="est__err">{err.zip}</em>}<small>We serve {site.city} and nearby {site.area} areas</small></label>
                  <fieldset><legend>How big is the project?</legend><Opts options={SIZES} value={d.size} onChange={set('size')} />{err.size && <p className="est__err">{err.size}</p>}</fieldset>
                  <fieldset><legend>When do you want to start? <small>(optional)</small></legend><Opts options={WHEN} value={d.when} onChange={set('when')} optional /></fieldset>
                  <fieldset><legend>Property type <small>(optional)</small></legend><Opts options={PROPERTY} value={d.type} onChange={set('type')} optional /></fieldset>
                </>
              )}

              {step === 3 && (
                <>
                  <div className="est__note"><img src="/images/avatar.jpg" alt="" width="40" height="40" /><p><b>Veterans HVAC/R</b> will review your request and contact you.</p></div>
                  <label className="est__f"><span>Email <small>(optional)</small></span><input {...input('email')} type="email" placeholder="name@email.com" autoComplete="email" />{err.email && <em className="est__err">{err.email}</em>}</label>
                  <fieldset><legend>Best time to call</legend><Opts options={CALL_TIMES} value={d.callTime} onChange={set('callTime')} /></fieldset>
                  <label className="est__f"><span>Anything else? <small>(optional)</small></span><textarea {...input('notes')} rows="4" placeholder="Access, timing, or anything we should know" /></label>
                  <label className="est__check2"><input type="checkbox" checked={d.list} onChange={(e) => set('list')(e.target.checked)} /><span>Sign up for our email list for updates, promotions, and more.</span></label>
                  {status === 'error' && <p className="est__err">Something went wrong. Please call <a href={`tel:${site.tel}`}>{site.phone}</a> or email <a href={`mailto:${site.email}`}>{site.email}</a>.</p>}
                </>
              )}
            </div>
            <footer className="est__foot">
              <button className="est__primary" type="button" onClick={next} disabled={status === 'sending'}>{step < 3 ? 'Continue' : status === 'sending' ? 'Sending…' : 'Get My Free Estimate'}</button>
              <p><Icon name="lock" size={13} /> We never share your info. Veterans HVAC/R will review your request and contact you.</p>
            </footer>
          </>
        )}
      </div>
    </div>
  )
}
