import { useState } from 'react'
import { services } from '../data/services.js'
import { business } from '../data/business.js'
import { Icon } from './ui.jsx'

// While business.formEmail is null (mockup), submissions are simulated and
// nothing is sent. Set formEmail to go live through FormSubmit.
export default function ContactForm({ compact = false, source = 'Contact page', defaultService = '' }) {
  const [status, setStatus] = useState('idle')

  async function onSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form).entries())
    if (data._honey) return
    setStatus('sending')
    try {
      if (business.formEmail) {
        const res = await fetch(`https://formsubmit.co/ajax/${business.formEmail}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ ...data, _subject: `New estimate request from ${data.name || 'website'} (${source})`, _template: 'table', _captcha: 'false', 'Lead source': source }),
        })
        if (!res.ok) throw new Error('Send failed')
      } else {
        await new Promise(r => setTimeout(r, 700))
      }
      setStatus('sent'); form.reset()
      try { sessionStorage.setItem('stfi_lead', '1') } catch {}
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div className="form-success" role="status">
        <span className="form-success__icon"><Icon name="check" /></span>
        <h3>Request received!</h3>
        <p>We'll call you back to set up your free estimate. Need us now? Call <a href={business.phoneHref}>{business.phone}</a>.</p>
      </div>
    )
  }

  return (
    <form className={`form ${compact ? 'form--compact' : ''}`} onSubmit={onSubmit}>
      <input type="text" name="_honey" tabIndex="-1" autoComplete="off" className="hp" aria-hidden="true" />
      <div className="form__row">
        <label>Name<input name="name" required autoComplete="name" placeholder="Your name" /></label>
        <label>Phone<input name="phone" type="tel" required autoComplete="tel" placeholder="(318) 555-0123" /></label>
      </div>
      {!compact && (
        <div className="form__row">
          <label>Email <em>(optional)</em><input name="email" type="email" autoComplete="email" placeholder="you@email.com" /></label>
          <label>Town<input name="location" placeholder="e.g. Pineville" /></label>
        </div>
      )}
      <label>What are we insulating?
        <select name="service" defaultValue={defaultService}>
          <option value="">Choose one…</option>
          {services.map(s => <option key={s.slug} value={s.name}>{s.name}</option>)}
          <option value="Not sure">Not sure yet</option>
        </select>
      </label>
      {!compact && (
        <label>Tell us about the project<textarea name="message" rows="4" placeholder="Square footage, hot rooms, metal building sweating, new build…" /></label>
      )}
      <button className="btn btn--gold btn--block" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : compact ? 'Call Me Back' : 'Get My Free Estimate'}
      </button>
      {status === 'error' && <p className="form__error" role="alert">Something went wrong. Please call us instead.</p>}
      <p className="form__note">Rather talk? Call <a href={business.phoneHref}>{business.phone}</a> · {business.hoursText}</p>
    </form>
  )
}
