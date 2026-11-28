import { ArrowUpRight, Download, FileText } from 'lucide-react'
import { getSettings } from '@/lib/cms'

export const metadata = {
  title: 'CV — Özer Çetinkaya',
  description: 'Explore Özer Çetinkaya’s experience in product management, user experience, and technology. View or download his CV.',
  alternates: { canonical: '/cv' },
}

export default async function CVPage() {
  const settings = await getSettings()
  const cvUrl = typeof settings.cv === 'object' && settings.cv?.url || '/ozer-resume-2026.pdf'
  return <div className="cv-page site-shell">
    <header className="cv-page-heading"><div><p className="eyebrow">ÖZER ÇETİNKAYA / CURRICULUM VITAE</p><h1>My experience.<br /><span className="serif-accent">All in one place.</span></h1><p>A closer look at my roles, skills, and product journey.</p></div><a className="neo-button resume-view" href={cvUrl} download="Ozer-Cetinkaya-CV.pdf">Download PDF <Download size={19} aria-hidden="true" /></a></header>
    <section className="cv-document" aria-label="CV document"><div className="cv-document-bar"><span><FileText size={20} aria-hidden="true" /> Özer Çetinkaya · CV</span><a href={cvUrl} target="_blank" rel="noopener noreferrer">Open PDF <ArrowUpRight size={18} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a></div><iframe className="cv-document-viewer" src={cvUrl + '#view=FitH'} title="Özer Çetinkaya — CV PDF" /><p className="cv-viewer-help">Can’t see the document? <a href={cvUrl} target="_blank" rel="noopener noreferrer">Open the PDF in a new tab</a> or download a copy above.</p></section>
  </div>
}
