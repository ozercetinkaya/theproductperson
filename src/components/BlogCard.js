import { blogURL } from '@/lib/urls'
import MotionCard from './MotionCard'
import Image from "next/image"
import Link from 'next/link'
import { readingMinutes } from '@/lib/content-utils'

export default function BlogCard({ post }) {
  const cover = typeof post.cover === 'object' ? post.cover : null
  const category = typeof post.category === 'object' ? post.category : null
  return <MotionCard className="writing-card"><Link href={blogURL(post.slug)}>
    {cover?.url ? <Image unoptimized className="writing-card-image" src={cover.sizes?.card?.url || cover.url} alt={cover.alt || ''} width={800} height={500} loading="lazy" /> : <div className="writing-card-art" aria-hidden="true"><span>✳</span><small>PRODUCT NOTES</small></div>}
    <div className="writing-card-copy"><p className="eyebrow">{category?.title || 'Notes'} · {readingMinutes(post.content)} min read</p>
      <h2>{post.title}</h2><p>{post.excerpt}</p><div className="writing-card-footer"><time dateTime={post.publishedAt}>{post.publishedAt ? new Date(post.publishedAt).toLocaleDateString('en-GB', { month: 'short', day: 'numeric', year: 'numeric' }) : ''}</time><span aria-label="Read article">↗</span></div>
    </div></Link></MotionCard>
}
