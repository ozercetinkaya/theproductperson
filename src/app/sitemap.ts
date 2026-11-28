import type { MetadataRoute } from 'next'
import { getCMS, absoluteURL } from '@/lib/cms'
import { headers } from 'next/headers'
import { blogOrigin, absoluteBlogURL } from '@/lib/urls'
import { hasCaseStudy } from '@/data/case-studies'

export const dynamic = 'force-dynamic'
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const origin = blogOrigin()
  const onBlog = Boolean(origin && (await headers()).get('host') === new URL(origin).host)
  const mainPages = ['/', '/about', '/projects', '/cv'].map(url => ({ url: absoluteURL(url) }))
  const cms = await getCMS()
  if (!onBlog) {
    const projects = await cms.find({ collection: 'projects', overrideAccess: false, draft: false, depth: 0, pagination: false, where: { _status: { equals: 'published' } } })
    for (const project of projects.docs) if (hasCaseStudy(project.caseStudySlug)) mainPages.push({ url: absoluteURL(`/projects/${project.caseStudySlug}`) })
  }
  if (origin && !onBlog) return mainPages
  const result = await cms.find({ collection: 'posts', overrideAccess: false, draft: false, depth: 0, pagination: false,
    where: { and: [{ _status: { equals: 'published' } }, { 'meta.noindex': { not_equals: true } }] },
  })
  return [
    ...(!onBlog ? mainPages : []),
    { url: absoluteBlogURL() }, { url: absoluteBlogURL('/subscribe') },
    ...result.docs.filter(post => !post.meta?.canonical || post.meta.canonical === absoluteURL(`/blog/${post.slug}`) || post.meta.canonical === absoluteBlogURL(post.slug))
      .map(post => ({ url: absoluteBlogURL(post.slug), lastModified: post.updatedAt })),
  ]
}
