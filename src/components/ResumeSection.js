import Link from 'next/link'
import { ArrowUpRight, Download, FileText } from 'lucide-react'
import ToolSticker from './ToolSticker'

export default function ResumeSection({ cvUrl }) {
  return <section id="cv" className="resume-section" aria-labelledby="resume-title">
    <div className="site-shell resume-card">
      <div className="resume-art" aria-hidden="true">
        <div className="resume-paper"><div className="resume-paper-top"><FileText size={28} strokeWidth={1.5} /><span>RÉSUMÉ / PDF</span></div><strong>Özer<br />Çetinkaya.</strong><p>The Product Person</p><div className="resume-paper-lines"><i /><i /><i /></div><span className="resume-paper-sign">Product mind. People first.</span></div>
        <span className="resume-sticker">A little more<br />about my journey ↗</span>
        <ToolSticker brand="github" className="resume-tool" />
      </div>
      <div className="resume-copy"><p className="eyebrow">MY EXPERIENCE, AT A GLANCE</p><h2 id="resume-title">The story so far.<br /><span className="serif-accent">In one document.</span></h2><p>Take a closer look at my experience, skills, and the teams I’ve worked with. Open my CV or keep a copy for later.</p><div className="resume-actions"><Link className="neo-button resume-view" href="/cv">View my CV <ArrowUpRight size={19} aria-hidden="true" /></Link><a className="neo-button button-paper" href={cvUrl} download="Ozer-Cetinkaya-CV.pdf">Download PDF <Download size={18} aria-hidden="true" /></a></div></div>
    </div>
  </section>
}
