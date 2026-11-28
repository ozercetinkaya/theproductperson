'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, Plus } from 'lucide-react'
import { faqGroups } from '@/data/faq'
import ToolSticker from './ToolSticker'

export default function FAQSection() {
  const [active, setActive] = useState(0)
  const tabs = useRef([])
  function navigate(event, index) {
    let next
    if (event.key === 'ArrowRight') next = (index + 1) % faqGroups.length
    if (event.key === 'ArrowLeft') next = (index - 1 + faqGroups.length) % faqGroups.length
    if (event.key === 'Home') next = 0
    if (event.key === 'End') next = faqGroups.length - 1
    if (next === undefined) return
    event.preventDefault()
    setActive(next)
    tabs.current[next]?.focus()
  }

  return <section id="faq" className="faq-section" aria-labelledby="faq-title"><div className="site-shell section-space">
    <header className="faq-heading"><ToolSticker brand="openai" className="faq-tool" /><p className="eyebrow">05 / FREQUENTLY ASKED QUESTIONS</p><h2 id="faq-title">Curious? <span className="serif-accent">Good.</span></h2><p>A little more about me, my process, and working together.</p></header>
    <div className="faq-tabs" role="tablist" aria-label="Frequently asked question categories">{faqGroups.map((group, index) => <button key={group.id} ref={element => { tabs.current[index] = element }} type="button" role="tab" id={'faq-tab-' + group.id} aria-controls={'faq-panel-' + group.id} aria-selected={active === index} tabIndex={active === index ? 0 : -1} onClick={() => setActive(index)} onKeyDown={event => navigate(event, index)}><span className="faq-tab-number" aria-hidden="true">0{index + 1}</span>{group.label}</button>)}</div>
    {faqGroups.map((group, index) => <div className="faq-panel" role="tabpanel" key={group.id} id={'faq-panel-' + group.id} aria-labelledby={'faq-tab-' + group.id} hidden={active !== index} tabIndex={0}>
      {group.questions.map((item, questionIndex) => <details className="faq-item" key={item.question}><summary><span className="faq-question-number" aria-hidden="true">0{questionIndex + 1}</span><h3>{item.question}</h3><Plus size={22} aria-hidden="true" /></summary><div className="faq-answer"><p>{item.answer}</p>{item.href && <Link className="underlined-link" href={item.href}>{item.linkLabel}<ArrowUpRight size={18} aria-hidden="true" /></Link>}</div></details>)}
    </div>)}
    <p className="faq-contact-note">Have a different question? <a href="#contact">Let’s talk <span aria-hidden="true">↗</span></a></p>
  </div></section>
}
