'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import BlogNavigation from './BlogNavigation'

export default function Navbar({ blogHost = false, blogHref = '/blog', subscribeHref = '/subscribe', mainHref = '/' }) {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const toggle = useRef(null)
  const links = [{ href: '/projects', text: 'Work' }, { href: '/about', text: 'About' }, { href: blogHref, text: 'Writing' }, { href: '/cv', text: 'CV' }]
  if (blogHost || pathname === '/subscribe' || pathname.startsWith('/blog')) return <BlogNavigation mainHref={mainHref} blogHref={blogHref} subscribeHref={subscribeHref} />
  return <header className="site-header">
    <div className="topline"><span>CURIOUS BY NATURE.</span><span aria-hidden="true">✳</span><span>PRODUCT PERSON BY CHOICE.</span></div>
    <nav className="site-nav site-shell" aria-label="Main navigation" onKeyDown={event => { if (event.key === 'Escape' && open) { setOpen(false); toggle.current?.focus() } }}>
      <Link href="/" className="wordmark" aria-label="The Product Person home" onClick={() => setOpen(false)}><span className="wordmark-symbol" aria-hidden="true">✳</span><span>the product<br /><strong>person.</strong></span></Link>
      <button ref={toggle} className="menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="main-menu" onClick={() => setOpen(!open)}>{open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}</button>
      <div id="main-menu" className={'nav-links' + (open ? ' is-open' : '')}>
        {links.map(link => <Link key={link.href} href={link.href} aria-current={pathname.startsWith(link.href) ? 'page' : undefined} onClick={() => setOpen(false)}>{link.text}</Link>)}
        <Link className="neo-button nav-contact" href="/#contact" onClick={() => setOpen(false)}>Let’s talk <ArrowUpRight size={18} aria-hidden="true" /></Link>
      </div>
    </nav>
  </header>
}
