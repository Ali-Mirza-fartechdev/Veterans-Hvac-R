import { useRef, useState } from 'react'
import { gsap, prefersReduced } from '../lib/motion'
import { site } from '../data/site'

/** "Drop us a line!" — Name, Email*, Message, email-list opt-in. */
export default function InquiryForm({ onDone, tone = 'dark' }) {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const msg = useRef(null)

  const pop = () => !prefersReduced() && msg.current && gsap.fromTo(msg.current, { scale: 0.85, opacity: 0, y: 14 }, { scale: 1, opacity: 1, y: 0, duration: 0.8, ease: 'back.out(2)' })

  const submit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const f = Object.fromEntries(new FormData(form))
    if (f.company) return // honeypot
    setStatus('sending')
    try {
      if (site.formEndpoint) {
        const r = await fetch(site.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ name: f.name, email: f.email, message: f.message, emailList: !!f.list }) })
        if (!r.ok) throw new Error('bad response')
      } else {
        const body = `Name: ${f.name || ''}\nEmail: ${f.email}\n${f.list ? 'Please add me to your email list.\n' : ''}\n${f.message || ''}`
        window.location.href = `mailto:${site.email}?subject=${encodeURIComponent('Website inquiry from ' + (f.name || f.email))}&body=${encodeURIComponent(body)}`
      }
      setStatus('sent'); form.reset(); onDone && onDone(); setTimeout(pop, 30)
    } catch {
      setStatus('error'); setTimeout(pop, 30)
    }
  }

  return (
    <form className={`inq inq--${tone}`} onSubmit={submit} noValidate={false}>
      <p className="inq__lead">Drop us a line!</p>
      <label className="inq__f"><span>Name</span><input name="name" autoComplete="name" placeholder="Name" /></label>
      <label className="inq__f"><span>Email*</span><input name="email" type="email" required autoComplete="email" placeholder="Email*" /></label>
      <label className="inq__f"><span>Message</span><textarea name="message" rows="6" placeholder="Message" /></label>
      <input className="inq__hp" name="company" tabIndex="-1" autoComplete="off" aria-hidden="true" />
      <label className="inq__check"><input type="checkbox" name="list" /><i /><span>Sign up for our email list for updates, promotions, and more.</span></label>
      <button className="btn btn--light inq__send" type="submit" disabled={status === 'sending'}>
        <span className="btn__fill" />
        <span className="btn__roll"><span>{status === 'sending' ? 'Sending…' : 'Send'}</span><span aria-hidden="true">{status === 'sending' ? 'Sending…' : 'Send'}</span></span>
      </button>
      <div ref={msg} className="inq__msg" role="status" aria-live="polite">
        {status === 'sent' && <p className="is-ok">{site.formEndpoint ? 'Thanks — your message is on its way. We’ll be in touch soon.' : 'Your email app should have opened with your message ready to send.'}</p>}
        {status === 'error' && <p className="is-err">Something went wrong. Please email <a href={`mailto:${site.email}`}>{site.email}</a> or call <a href={`tel:${site.tel}`}>{site.phone}</a>.</p>}
      </div>
    </form>
  )
}
