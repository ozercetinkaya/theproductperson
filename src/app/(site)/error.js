'use client'
export default function Error({ reset }) {
  return <section className="empty-state"><h1>Something needs a moment.</h1><p>We couldn't load this page. Please try again.</p><button className="action-button" onClick={reset}>Try again</button></section>
}
