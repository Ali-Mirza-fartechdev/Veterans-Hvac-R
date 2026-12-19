import { useState } from 'react'
import { LOOKING_FOR } from '../data/estimate'
import { sendEstimate, validPhone, validZip, validEmail } from '../lib/estimate'
import { site } from '../data/site'
import Icon from './Icon'

/** Compact inline "Request a free estimate" card (single step) */
export default function EstimateCard({ title = 'Request a free estimate', intro = 'Tell us about your project and we will get back to you quickly. No pressure, no obligation.', className = '' }) {
  const [status, setStatus] = useState('idle')
  const [err, setErr] = useState('')
  const submit = async (e) => {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.currentTarget))
    if (f.company) return
    if (!validPhone(f.phone || '')) return setErr('Please enter a phone number we can reach you at.')
    if (!validZip(f.zip || '')) return setErr('Please enter a 5-digit ZIP code.')
    if (!validEmail(f.email || '')) return setErr('That email doesn’t look right.')
    setErr(''); setStatus('sending')
    try { await sendEstimate({ service: f.service, name: f.name, phone: f.phone, email: f.email, zip: f.zip, notes: f.notes }); setStatus('sent'); e.target.reset() } catch { setStatus('error') }
  }
  return (
    <form className={`ecard ${className}`} onSubmit={submit} data-reveal>
      <h2 className="ecard__t">{title}</h2>
      <p className="ecard__p">{intro}</p>
      <div className="ecard__grid">
        <input name="name" required placeholder="Your name" autoComplete="name" aria-label="Your name" />
        <input name="phone" required type="tel" inputMode="tel" placeholder="Phone" autoComplete="tel" aria-label="Phone" />
        <input name="email" type="email" placeholder="Email" autoComplete="email" aria-label="Email" />
        <input name="zip" required inputMode="numeric" maxLength={5} placeholder="ZIP code" autoComplete="postal-code" aria-label="ZIP code" />
      </div>
      <label className="ecard__lbl" htmlFor="ec-service">Project type</label>
      <select id="ec-service" name="service" required defaultValue="">
        <option value="" disabled>Choose one…</option>
        {LOOKING_FOR.map((o) => <option key={o}>{o}</option>)}
      </select>
      <textarea name="notes" rows="3" placeholder="Anything else? (optional)" aria-label="Anything else" />
      <input className="ecard__hp" name="company" tabIndex="-1" autoComplete="off" aria-hidden="true" />
      <button className="ecard__btn" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Get my free estimate'}</button>
      <p className="ecard__fine"><Icon name="lock" size={13} /> We never share your info. Our team will call soon.</p>
      <div role="status" aria-live="polite" className="ecard__msg">
        {err && <p className="is-err">{err}</p>}
        {status === 'sent' && <p className="is-ok">{site.formEndpoint ? 'Thank you! We received your request and will call you soon.' : 'Your email app should have opened with your request ready to send.'}</p>}
        {status === 'error' && <p className="is-err">Something went wrong. Please call {site.phone}.</p>}
      </div>
    </form>
  )
}
