import { blogURL, localMediaPath, mainOrigin } from '@/lib/urls'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { readingMinutes } from '@/lib/content-utils'
import MotionCard from './MotionCard'
import ToolSticker from './ToolSticker'

export default function FeaturedPosts({ posts }) {
  if (!posts.length) return null
  return <section id="featured-posts" className="featured-posts" aria-labelledby="featured-posts-title"><div className="site-shell section-space">
    <ToolSticker brand="growth" className="growth-doodle" /><header className="featured-posts-heading"><ToolSticker brand="claude" className="featured-tool" /><p className="eyebrow">04 / IDEAS WORTH SHARING</p><h2 id="featured-posts-title">Featured blog posts<span>.</span></h2><p>Notes on building products, understanding people, and learning along the way.</p></header>
    <div className={'featured-posts-grid' + (posts.length === 1 ? ' has-single-post' : '')}>{posts.map((post, index) => {
      const cover = typeof post.cover === 'object' && post.cover
      const coverSrc = localMediaPath(cover?.sizes?.card?.url || cover?.url, mainOrigin())
      const category = typeof post.category === 'object' && post.category
      return <MotionCard className="featured-post-card" key={post.id} tilt={index % 2 ? 0.5 : -0.5}>
        <Link href={blogURL(post.slug)} className="featured-post-link">
          <div className="featured-post-image">{coverSrc ? <Image unoptimized={!coverSrc.startsWith('/api/media/file/')} src={coverSrc} alt={cover.alt || ''} width={800} height={500} loading="lazy" sizes="auto, (max-width: 800px) calc(100vw - 80px), 550px" /> : <div className="featured-post-art" aria-hidden="true"><span>✳</span><small>THE PRODUCT PERSON / NOTES</small></div>}</div>
          <div className="featured-post-copy"><p className="eyebrow">{category?.title || 'PRODUCT NOTES'} · {readingMinutes(post.content)} MIN READ</p><h3>{post.title}</h3><p className="featured-post-excerpt">{post.excerpt}</p><div className="featured-post-bottom"><span>Read full post <ArrowUpRight size={23} aria-hidden="true" /></span>{post.publishedAt && <time dateTime={post.publishedAt}>{new Date(post.publishedAt).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })}</time>}</div></div>
        </Link>
      </MotionCard>
    })}</div>
    <div className="featured-posts-footer"><Link className="neo-button button-paper" href={blogURL()}>Explore all writing <ArrowUpRight size={20} aria-hidden="true" /></Link></div>
  </div></section>
}
