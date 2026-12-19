import { site } from '../data/site'

/** Sends a free-estimate request. Uses the Formspree endpoint if configured, otherwise opens a prefilled email. */
export async function sendEstimate(f) {
  const rows = [
    ['Looking for', f.service], ['Name', f.name], ['Phone', f.phone], ['ZIP code', f.zip],
    ['Project size', f.size], ['Start', f.when], ['Property type', f.type],
    ['Email', f.email], ['Best time to call', f.callTime], ['Details', f.notes],
    ['Email list', f.list ? 'Yes — please add me to the email list' : ''],
  ].filter(([, v]) => v)
  if (site.formEndpoint) {
    const r = await fetch(site.formEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ _subject: `Free estimate request — ${f.name}`, ...Object.fromEntries(rows) }),
    })
    if (!r.ok) throw new Error('Request failed')
    return 'sent'
  }
  const body = rows.map(([k, v]) => `${k}: ${v}`).join('\n')
  window.location.href = `mailto:${site.email}?subject=${encodeURIComponent('Free estimate request — ' + f.name)}&body=${encodeURIComponent(body)}`
  return 'mailto'
}

export const validPhone = (v) => v.replace(/\D/g, '').length >= 10
export const validZip = (v) => /^\d{5}$/.test(v.trim())
export const validEmail = (v) => !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
