'use client'

export default function BackToTop({ children, className }) {
  return <a href="#top" className={className} aria-label="The Product Person — back to top" onClick={event => {
    event.preventDefault()
    window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
    document.getElementById('top')?.focus({ preventScroll: true })
  }}>{children}</a>
}
