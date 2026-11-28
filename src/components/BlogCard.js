import { blogURL, localMediaPath, mainOrigin } from '@/lib/urls'
import MotionCard from './MotionCard'
import Image from "next/image"
import Link from 'next/link'
import { readingMinutes } from '@/lib/content-utils'

export default function BlogCard({ post }) {
  const cover = typeof post.cover === 'object' ? post.cover : null
  const coverSrc = localMediaPath(cover?.sizes?.card?.url || cover?.url, mainOrigin())
  const category = typeof post.category === 'object' ? post.category : null
  return <MotionCard className="writing-card"><Link href={blogURL(post.slug)}>
    {coverSrc ? <Image unoptimized={!coverSrc.startsWith('/api/media/file/')} className="writing-card-image" src={coverSrc} alt={cover.alt || ''} width={800} height={500} loading="lazy" sizes="auto, (max-width: 600px) calc(100vw - 40px), (max-width: 1000px) 50vw, 600px" /> : <div className="writing-card-art" aria-hidden="true"><span>✳</span><small>PRODUCT NOTES</small></div>}
    <div className="writing-card-copy"><p className="eyebrow">{category?.title || 'Notes'} · {readingMinutes(post.content)} min read</p>
      <h2>{post.title}</h2><p>{post.excerpt}</p><div className="writing-card-footer"><time dateTime={post.publishedAt}>{post.publishedAt ? new Date(post.publishedAt).toLocaleDateString('en-GB', { month: 'short', day: 'numeric', year: 'numeric' }) : ''}</time><span aria-label="Read article">↗</span></div>
    </div></Link></MotionCard>
}
