'use client'

import { useState } from 'react'
import { ArrowUpRight, ArrowRight, CheckCircle2 } from 'lucide-react'
import { sendContactForm } from './contact/actions'
import ToolSticker from './ToolSticker'

export default function ContactSection({ email = 'ozercetinka@gmail.com', linkedin = 'https://www.linkedin.com/in/ozercetinkaya/' }) {
  const [status, setStatus] = useState('idle')
  async function submit(event) {
    event.preventDefault()
    if (status === 'sending') return
    const data = new FormData(event.currentTarget)
    setStatus('sending')
    try { await sendContactForm(data); setStatus('success') } catch { setStatus('error') }
  }
  return <section id="contact" className="contact-section" aria-labelledby="contact-title"><div className="site-shell contact-grid">
    <div className="contact-copy"><p className="eyebrow">HAVE SOMETHING IN MIND?</p><h2 id="contact-title">Good things<br />start with a<br /><span>conversation.</span></h2><p>A product challenge, a new opportunity, or just a good question. I’d love to hear from you.</p><a className="contact-email" href={'mailto:' + email}>{email} <ArrowUpRight size={22} aria-hidden="true" /></a><a className="underlined-link" href={linkedin} target="_blank" rel="noopener noreferrer">Find me on LinkedIn <ArrowUpRight size={18} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a></div>
    <div className="contact-form-card">{status === 'success' ? <div className="contact-success" role="status"><CheckCircle2 size={42} aria-hidden="true" /><h3>Message sent.<br />Thank you!</h3><p>I’ll get back to you by email.</p><button type="button" className="neo-button button-paper" onClick={() => setStatus('idle')}>Send another message <ArrowRight size={18} aria-hidden="true" /></button></div> : <form onSubmit={submit} aria-busy={status === 'sending'}><h3>Say hello <span aria-hidden="true">↗</span></h3><div className="contact-field"><label htmlFor="contact-name">Your name</label><input id="contact-name" name="name" autoComplete="name" placeholder="Alex Taylor" maxLength={100} required /></div><div className="contact-field"><label htmlFor="contact-email">Email address</label><input id="contact-email" name="email" type="email" autoComplete="email" placeholder="alex@company.com" maxLength={254} required /></div><div className="contact-field"><label htmlFor="contact-message">What’s on your mind?</label><textarea id="contact-message" name="message" placeholder="Tell me a little about it…" rows={4} maxLength={5000} required /></div>{status === 'error' && <p className="form-error" role="alert">Your message couldn’t be sent. Please try again or <a href={'mailto:' + email}>email me directly</a>.</p>}<button type="submit" className="neo-button" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send message'}<ArrowUpRight size={20} aria-hidden="true" /></button><p className="form-note">Your details are only used to reply to your message.</p></form>}</div>
    <ToolSticker brand="supabase" className="contact-tool" /><ToolSticker brand="experiments" className="experiments-doodle" />
  </div></section>
}
