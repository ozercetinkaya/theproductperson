import Link from 'next/link'
export default function NotFound() {
  return <section className="empty-state"><p className="eyebrow">404 / NOT FOUND</p><h1>This page isn't here.</h1><p>It may have moved or is no longer published.</p><Link className="action-button" href="/blog">Explore the writing</Link></section>
}
