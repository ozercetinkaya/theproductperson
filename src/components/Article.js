import { blogURL } from '@/lib/urls'
import Image from "next/image"
import Link from 'next/link'
import { RichText } from '@payloadcms/richtext-lexical/react'
import { readingMinutes, slugify, textFromLexical, safeLink } from '@/lib/content-utils'

export default function Article({ post, preview = false }) {
  const cover = typeof post.cover === 'object' ? post.cover : null
  const category = typeof post.category === 'object' ? post.category : null
  const content = post.content ? structuredClone(post.content) : null
  const headings = []
  const collect = (node) => {
    if (node.type === 'heading') {
      node.anchor = `${slugify(textFromLexical(node)) || 'section'}-${headings.length + 1}`
      headings.push({ id: node.anchor, title: textFromLexical(node) })
    }
    for (const child of node.children || []) collect(child)
  }
  if (content?.root) collect(content.root)
  const renderLink = ({ node, nodesToJSX }) => {
    const children = nodesToJSX({ nodes: node.children })
    const doc = node.fields.doc
    const href = node.fields.linkType === 'internal'
      ? (doc?.relationTo === 'posts' && typeof doc.value === 'object' && doc.value?.slug ? blogURL(doc.value.slug) : undefined)
      : safeLink(node.fields.url)
    return href ? <a href={href} target={node.fields.newTab ? '_blank' : undefined} rel={node.fields.newTab ? 'noopener noreferrer' : undefined}>{children}</a> : <>{children}</>
  }
  return <article className="article-page">
    {preview && <aside className="preview-banner">Önizleme — bu taslak ziyaretçilere gösterilmez. <Link href={`/admin/collections/posts/${post.id}`}>Editöre dön ↗</Link></aside>}
    <nav className="article-breadcrumb" aria-label="Breadcrumb"><Link href={blogURL()}>Writing</Link><span aria-hidden="true">/</span><span>{post.title || 'Untitled draft'}</span></nav>
    <header className="article-header"><p className="eyebrow">{category?.title || 'PRODUCT NOTES'}</p><h1>{post.title || 'Untitled draft'}</h1><p className="article-excerpt">{post.excerpt}</p>
      <div className="article-byline"><span>{post.authorName || 'Özer Çetinkaya'}</span><span aria-hidden="true">·</span>{post.publishedAt && <time dateTime={post.publishedAt}>{new Date(post.publishedAt).toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' })}</time>}<span>{readingMinutes(content)} min read</span></div>
    </header>
    {cover?.url && <figure className="article-cover"><Image unoptimized src={cover.sizes?.hero?.url || cover.url} alt={cover.alt || ''} width={cover.width || 1600} height={cover.height || 900} />{cover.caption && <figcaption>{cover.caption}</figcaption>}</figure>}
    <div className="article-layout">
      <aside className="article-sidebar">{post.showContents !== false && headings.length > 1 && <nav aria-label="On this page"><p className="eyebrow">ON THIS PAGE</p><ol>{headings.map(item => <li key={item.id}><a href={`#${item.id}`}>{item.title}</a></li>)}</ol></nav>}</aside>
      <div className="article-body">{content ? <RichText data={content} converters={({ defaultConverters }) => ({
        ...defaultConverters, link: renderLink, autolink: renderLink,
        heading: ({ node, nodesToJSX }) => { const Tag = node.tag === 'h3' ? 'h3' : 'h2'; return <Tag id={node.anchor}>{nodesToJSX({ nodes: node.children })}</Tag> },
        blocks: { code: ({ node }) => <pre><code>{node.fields.code}</code></pre> },
        upload: ({ node }) => { const media = node.value; return typeof media === 'object' && media?.url ? <figure><Image unoptimized src={media.sizes?.hero?.url || media.url} alt={media.alt || ''} width={media.width} height={media.height} loading="lazy" />{media.caption && <figcaption>{media.caption}</figcaption>}</figure> : null },
      })} /> : <p>İçeriğin burada görünecek. Editörde yazmaya başla.</p>}
      {post.tags?.length > 0 && <ul className="article-tags" aria-label="Tags">{post.tags.map((tag, index) => <li key={tag.id || index}>{tag.label}</li>)}</ul>}
      <footer className="article-end"><p>Thanks for reading.</p><Link href={blogURL()}>← More ideas to explore</Link></footer>
      </div>
    </div>
  </article>
}
