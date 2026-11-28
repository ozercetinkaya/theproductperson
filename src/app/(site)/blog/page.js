import Link from 'next/link'
import { getCMS, getSettings } from '@/lib/cms'
import { pageNumber } from '@/lib/content-utils'
import BlogCard from '@/components/BlogCard'
import SubscribeForm from '@/components/SubscribeForm'
import { absoluteBlogURL, blogURL } from '@/lib/urls'

export async function generateMetadata({ searchParams }) {
  const query = await searchParams
  const filtered = Boolean(query.q || query.category)
  const page = pageNumber(query.page)
  return { title: 'Writing', description: 'Notes on product thinking, design, and building useful things.',
    alternates: { canonical: absoluteBlogURL(page > 1 ? `?page=${page}` : '') },
    ...(filtered ? { robots: { index: false, follow: true } } : {}),
  }
}

export default async function BlogPage({ searchParams }) {
  const query = await searchParams
  const q = typeof query.q === 'string' ? query.q.trim().slice(0, 100) : ''
  const category = /^\d+$/.test(query.category || '') ? query.category : ''
  const page = pageNumber(query.page)
  const cms = await getCMS()
  const conditions = [{ _status: { equals: 'published' } }]
  if (q) conditions.push({ or: [{ title: { contains: q } }, { excerpt: { contains: q } }] })
  if (category) conditions.push({ category: { equals: Number(category) } })
  const [posts, categories] = await Promise.all([
    cms.find({ collection: 'posts', overrideAccess: false, draft: false, depth: 1, limit: 9, page, sort: '-publishedAt', where: { and: conditions } }),
    cms.find({ collection: 'categories', overrideAccess: false, pagination: false, sort: ['order', 'title'] }),
  ])
  const landing = !q && !category && page === 1
  const settings = await getSettings()
  const sections = landing ? await Promise.all(categories.docs.filter(topic => topic.showOnBlog !== false).map(async topic => ({ topic, posts: (await cms.find({ collection: 'posts', overrideAccess: false, draft: false, depth: 1, limit: Number(topic.postLimit || 3), sort: '-publishedAt', where: { and: [{ _status: { equals: 'published' } }, { category: { equals: topic.id } }] } })).docs }))) : []
  const featured = landing ? (await cms.find({ collection: 'posts', overrideAccess: false, draft: false, depth: 1, limit: 2, sort: ['-featured', '-publishedAt'], where: { _status: { equals: 'published' } } })).docs : []
  const pageLink = (value) => blogURL(`?${new URLSearchParams({ ...(q ? { q } : {}), ...(category ? { category } : {}), page: String(value) })}`)
  return <div className="writing-page editorial-blog">
    <div className="blog-editorial-hero"><header className="writing-header"><p className="eyebrow">THE PRODUCT PERSON / WRITING</p>
      <h1>Ideas worth<br /><span>thinking through.</span></h1>
      <p>Notes on product thinking, design, and building useful things.</p>
      <Link className="neo-button blog-newsletter-cta" href={blogURL('/subscribe')}>Get Product Notes in your inbox <span aria-hidden="true">↗</span></Link>
    </header><aside className="blog-join-panel"><p className="eyebrow">THE PRODUCT NOTES</p><h2>Good questions.<br />Straight to your inbox.</h2><SubscribeForm contactEmail={settings.contactEmail} /></aside></div>
    {landing && <>
      {featured.length > 0 && <section className="editorial-section editorial-start" aria-labelledby="start-here"><div className="editorial-section-heading"><h2 id="start-here">Start here <span aria-hidden="true">↘</span></h2><a href="#browse-everything" className="editorial-see-all">Browse everything →</a></div><div className={'editorial-grid columns-2' + (featured.length === 1 ? ' single-story' : '')}>{featured.map(post => <BlogCard key={post.id} post={post} />)}</div></section>}
      {sections.map(({ topic, posts: topicPosts }) => <section className={'editorial-section tone-' + (topic.color || 'yellow')} key={topic.id} aria-labelledby={'topic-title-' + topic.id} data-blog-topic={topic.id}><div className="editorial-section-heading"><h2 id={'topic-title-' + topic.id}>{topic.title} <span aria-hidden="true">↘</span></h2><Link className="editorial-see-all" href={blogURL('?category=' + topic.id)}>See all posts →</Link></div>{topic.description && <p className="editorial-description">{topic.description}</p>}{topicPosts.length ? <div className={'editorial-grid columns-' + (topic.postLimit || '3') + (topicPosts.length === 1 ? ' single-story' : '')}>{topicPosts.map(post => <BlogCard key={post.id} post={post} />)}</div> : <div className="topic-empty"><span aria-hidden="true">✳</span><div><h3>Good ideas take a little time.</h3><p>New notes on {topic.title.toLowerCase()} will appear here.</p></div><Link href={blogURL('/subscribe')}>Join Product Notes ↗</Link></div>}</section>)}
    </>}
    <section className="editorial-section editorial-browse" id="browse-everything" aria-labelledby="browse-title"><div className="editorial-section-heading"><h2 id="browse-title">Browse everything ↘</h2></div><nav className="blog-topic-pills" aria-label="Browse by topic"><Link aria-current={!category ? 'page' : undefined} href={blogURL() + '#browse-everything'}>All topics</Link>{categories.docs.map(topic => <Link key={topic.id} aria-current={category === String(topic.id) ? 'page' : undefined} href={blogURL('?category=' + topic.id) + '#browse-everything'}>{topic.title}</Link>)}</nav>
    <form className="writing-filters" action={blogURL()} role="search">
      <div><label htmlFor="blog-search">Search articles</label><input id="blog-search" type="search" name="q" placeholder="Find an idea…" defaultValue={q} maxLength={100} /></div>
      <div><label htmlFor="category">Topic</label><select id="category" name="category" defaultValue={category}><option value="">All topics</option>{categories.docs.map(item => <option key={item.id} value={item.id}>{item.title}</option>)}</select></div>
      <button className="action-button" type="submit">Find articles ↗</button>
      {(q || category) && <Link href={blogURL()} className="text-link">Clear filters</Link>}
    </form>
    <p className="results-count" role="status">{posts.totalDocs} {posts.totalDocs === 1 ? 'article' : 'articles'}{q ? ` matching “${q}”` : ''}</p>
    {posts.docs.length ? <div className="writing-grid">{posts.docs.map(post => <BlogCard key={post.id} post={post} />)}</div> :
      <section className="empty-state"><span aria-hidden="true">✳</span><h2>{q || category ? 'No matches just yet.' : 'A little room for new ideas.'}</h2><p>{q || category ? 'Try a different search or explore all topics.' : 'New articles will appear here when they are published.'}</p>{(q || category) && <Link className="action-button" href={blogURL()}>Explore all articles</Link>}</section>}
    {posts.totalPages > 1 && <nav className="pagination" aria-label="Article pages">
      {posts.hasPrevPage ? <Link href={pageLink(page - 1)}>← Previous</Link> : <span />}
      <span>Page {page} of {posts.totalPages}</span>
      {posts.hasNextPage ? <Link href={pageLink(page + 1)}>Next →</Link> : <span />}
    </nav>}
    </section>
  </div>
}
