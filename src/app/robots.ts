import type { MetadataRoute } from 'next'
import { absoluteURL } from '@/lib/cms'
import { blogOrigin } from '@/lib/urls'
import { headers } from 'next/headers'
export const dynamic = 'force-dynamic'
export default async function robots(): Promise<MetadataRoute.Robots> {
  const origin = blogOrigin()
  const onBlog = origin && (await headers()).get('host') === new URL(origin).host
  return { rules: { userAgent: '*', allow: ['/', '/api/media/file/'], disallow: ['/admin', '/api/', '/preview/'] }, sitemap: onBlog ? origin + '/sitemap.xml' : absoluteURL('/sitemap.xml') }
}
