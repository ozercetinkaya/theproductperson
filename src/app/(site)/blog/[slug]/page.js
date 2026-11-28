import { notFound, permanentRedirect } from 'next/navigation'
import { getPost, getSettings, absoluteURL, siteURL } from '@/lib/cms'
import { jsonLD } from '@/lib/content-utils'
import Article from '@/components/Article'
import { absoluteBlogURL, blogURL } from '@/lib/urls'

export async function generateMetadata({ params }) {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) return { title: 'Article not found', robots: { index: false } }
  const settings = await getSettings()
  const canonical = !post.meta?.canonical || post.meta.canonical === absoluteURL(`/blog/${post.slug}`) ? absoluteBlogURL(post.slug) : post.meta.canonical
  const image = [post.meta?.image, post.cover, settings.defaultImage].find(item => typeof item === 'object' && item?.url)
  const title = post.meta?.title || `${post.title} | ${settings.siteName || 'The Product Person'}`
  const description = post.meta?.description || post.excerpt
  return {
    title: { absolute: title }, description, alternates: { canonical },
    robots: { index: !post.meta?.noindex, follow: true },
    openGraph: { title, description, url: canonical, type: 'article', publishedTime: post.publishedAt, modifiedTime: post.updatedAt, authors: [post.authorName], images: image ? [{ url: absoluteURL(image.url), alt: image.alt }] : [] },
    twitter: { card: 'summary_large_image', title, description, images: image ? [absoluteURL(image.url)] : [] },
  }
}

export default async function PostPage({ params }) {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) notFound()
  if (post.slug !== slug) permanentRedirect(blogURL(post.slug))
  const url = absoluteBlogURL(post.slug)
  const cover = typeof post.cover === 'object' ? post.cover : null
  const structured = [
    { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: post.title, description: post.excerpt,
      datePublished: post.publishedAt, dateModified: post.updatedAt, mainEntityOfPage: url,
      author: { '@type': 'Person', name: post.authorName, url: `${siteURL()}/about` },
      ...(cover?.url ? { image: absoluteURL(cover.url) } : {}),
    },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Writing', item: absoluteBlogURL() },
      { '@type': 'ListItem', position: 2, name: post.title, item: url },
    ] },
  ]
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLD(structured) }} /><Article post={post} /></>
}
