import Link from 'next/link'
import { Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react'
import BackToTop from './BackToTop'
import MotionToggle from './MotionToggle'
import { getSettings } from '@/lib/cms'
import { blogURL, mainURL } from '@/lib/urls'

export default async function Footer() {
  const settings = await getSettings()
  return <footer className="site-footer expanded-footer"><div className="site-shell footer-main">
    <div className="footer-identity">
      <BackToTop className="footer-brand"><span className="footer-brand-mark" aria-hidden="true">✳</span><span>theproductperson<span className="brand-dot">.</span></span><ArrowUpRight className="footer-brand-arrow" size={23} aria-hidden="true" /></BackToTop>
      <p className="footer-name">Özer Çetinkaya</p>
      <p className="footer-titles"><span>Product Manager</span><span aria-hidden="true">·</span><span>Product Enthusiast</span><span aria-hidden="true">·</span><span>Curious Builder</span></p>
      <div className="footer-socials" aria-label="Connect with Özer">
        <a href={settings.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)"><Linkedin size={21} /></a>
        <a href="https://github.com/ozercetinkaya" target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in a new tab)"><Github size={21} /></a>
        <a href={'mailto:' + settings.contactEmail} aria-label="Email Özer"><Mail size={21} /></a>
      </div>
    </div>
    <nav className="footer-link-group" aria-label="Quick links"><h2>Quick links</h2><Link href={mainURL('/about')}>About</Link><Link href={mainURL('/projects')}>My work</Link><Link href={mainURL('/cv')}>CV</Link><Link href={mainURL('/#faq')}>FAQ</Link><Link href={mainURL('/#contact')}>Contact</Link></nav>
    <nav className="footer-link-group" aria-label="Explore"><h2>Explore</h2><Link href={blogURL()}>Blog</Link><Link href={blogURL('/subscribe')}>Newsletter</Link><Link href={mainURL('/#approach-title')}>How I work</Link><Link href={mainURL('/#featured-posts')}>Featured posts</Link></nav>
  </div><div className="site-shell footer-bottom"><p>© {new Date().getFullYear()} Özer Çetinkaya · The Product Person</p><Link href={mainURL('/admin')}>Manage site ↗</Link><MotionToggle /><a href="#top">Back to top ↑</a></div></footer>
}
