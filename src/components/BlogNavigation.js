'use client'

import Link from 'next/link'
import { useRef, useState } from 'react'
import { Menu, Search, X } from 'lucide-react'
import HomeEyes from './HomeEyes'

export default function BlogNavigation({ mainHref, blogHref, subscribeHref }) {
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)
  return <header className="blog-site-header"><nav className="blog-nav site-shell" aria-label="Blog navigation" onKeyDown={event => { if (event.key === 'Escape' && open) { setOpen(false); toggle.current?.focus() } }}>
    <Link href={blogHref} className="blog-wordmark"><span aria-hidden="true">✳</span><span>the product<br /><strong>notes.</strong></span></Link>
    <button ref={toggle} type="button" className="blog-menu-toggle" aria-label={open ? 'Close blog menu' : 'Open blog menu'} aria-controls="blog-menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={21} /> : <Menu size={21} />}</button>
    <div id="blog-menu" className={'blog-nav-links' + (open ? ' is-open' : '')}><Link href={mainHref + 'about'} onClick={() => setOpen(false)}>About</Link><Link href={mainHref + 'projects'} onClick={() => setOpen(false)}>My work</Link><Link href={mainHref + 'cv'} onClick={() => setOpen(false)}>CV</Link></div>
    <Link className="blog-search-link" href={blogHref + '#blog-search'} aria-label="Search articles"><Search size={22} /></Link>
    <Link className="blog-subscribe-button" href={subscribeHref}>Subscribe</Link>
    <HomeEyes href={mainHref} />
  </nav></header>
}
