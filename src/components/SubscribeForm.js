'use client'

import { useState } from 'react'
import { ArrowRight, CheckCircle2, Mail } from 'lucide-react'

export default function SubscribeForm({ contactEmail }) {
  const [status, setStatus] = useState('idle')
  const [message, setMessage] = useState('')
  async function subscribe(event) {
    event.preventDefault()
    if (status === 'sending') return
    const data = new FormData(event.currentTarget)
    setStatus('sending'); setMessage('')
    try {
      const response = await fetch('/api/newsletter', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: data.get('email'), consent: data.get('consent') === 'on', website: data.get('website') }) })
      const result = await response.json()
      if (!response.ok) throw new Error(result.error || 'Please try again shortly.')
      setMessage(result.message); setStatus('success')
    } catch (error) { setStatus('error'); setMessage(error.message || 'Please try again shortly.') }
  }
  return <div className="subscribe-form-card">
    {status === 'success' ? <div className="subscribe-success" role="status"><CheckCircle2 size={44} aria-hidden="true" /><h2>You’re in good company.</h2><p>{message}</p><button className="underlined-link" type="button" onClick={() => { setStatus('idle'); setMessage('') }}>Use a different email <ArrowRight size={17} aria-hidden="true" /></button></div> : <form onSubmit={subscribe} aria-busy={status === 'sending'}>
      <label htmlFor="subscribe-email">Your email address</label><div className="subscribe-input-row"><Mail size={21} aria-hidden="true" /><input type="email" id="subscribe-email" name="email" placeholder="you@example.com" required autoComplete="email" maxLength={254} aria-describedby="subscribe-privacy" /></div>
      <div className="subscribe-honeypot" aria-hidden="true"><label htmlFor="subscribe-website">Leave this field empty</label><input id="subscribe-website" name="website" tabIndex={-1} autoComplete="off" /></div>
      <label className="subscribe-consent"><input type="checkbox" name="consent" required /><span>I’d like to receive Product Notes by email.</span></label>
      {status === 'error' && <p className="form-error" role="alert">{message}</p>}
      <button className="neo-button" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Joining…' : 'Count me in'}<ArrowRight size={20} aria-hidden="true" /></button>
    </form>}
    <p id="subscribe-privacy" className="subscribe-privacy">Your email is used for Product Notes. To leave the list or remove your details, <a href={'mailto:' + contactEmail + '?subject=Product%20Notes%20subscription'}>email me</a>.</p>
  </div>
}
