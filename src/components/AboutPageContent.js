import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

import { experience, profileSummary, skillGroups, education, certificates } from '@/data/profile'

export default function AboutPageContent() {
  return <div className="about-page site-shell">
    <section className="about-page-hero" aria-labelledby="about-heading"><div><p className="eyebrow">THE PERSON BEHIND THE PRODUCTS</p><h1 id="about-heading">Curious mind.<br /><span className="serif-accent">Hands-on heart.</span></h1><p>I’m Özer Çetinkaya, a Product Manager based in Istanbul. I currently lead product initiatives at EmlakJet.</p><p>{profileSummary}</p><Link className="neo-button" href="/cv">View my CV <ArrowUpRight size={19} aria-hidden="true" /></Link></div><figure className="about-photo"><Image src="/profile.jpg" alt="Özer Çetinkaya" width={591} height={709} priority sizes="(max-width: 600px) 85vw, 480px" /><figcaption>Hi. Yes, I ask a lot of questions. ↗</figcaption></figure></section>
    <section id="experience" aria-labelledby="experience-heading"><div className="section-heading"><div><p className="eyebrow">THE PATH SO FAR</p><h2 id="experience-heading">Different industries.<br /><span className="serif-accent">Same curiosity.</span></h2></div></div><div className="experience-timeline">{experience.map(item => <article className="experience-entry" key={item.company + item.role}><p>{item.period}</p><div><h3>{item.company}</h3><p>{item.role}</p></div><div className="experience-details"><p>{item.text}</p><ul>{item.highlights.map(point => <li key={point}>{point}</li>)}</ul></div></article>)}</div></section>
    <p className="earlier-experience">Earlier experience includes project roles in design and corporate digital transformation.</p>
    <section className="profile-skills section-space" aria-labelledby="skills-title"><div className="section-heading"><h2 id="skills-title">Strategy meets <span className="serif-accent">craft.</span></h2></div><div className="profile-skill-grid">{skillGroups.map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div></section>
    <section className="profile-education" aria-label="Education, certificates and languages"><div><h2>Education</h2><ul>{education.map(item => <li key={item}>{item}</li>)}</ul></div><div><h2>Certificates</h2><ul>{certificates.map(item => <li key={item}>{item}</li>)}</ul><h2>Languages</h2><p>English — Full professional proficiency<br />Turkish — Native or bilingual proficiency</p></div></section>
    <section className="about-interests"><div><h2>There’s life beyond the roadmap.</h2><p>Basketball, running, a good book, time with loved ones, and the occasional video game. A little space away from a problem often brings a fresh perspective.</p></div><Link className="neo-button button-paper" href="/#contact">Let’s connect <ArrowUpRight size={18} aria-hidden="true" /></Link></section>
  </div>
}
