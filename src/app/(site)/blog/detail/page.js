import { notFound, permanentRedirect } from 'next/navigation'
import { getPost } from '@/lib/cms'
import { blogURL } from '@/lib/urls'

export default async function LegacyBlog({ searchParams }) {
  const params = await searchParams
  const slug = params.name || params.slug
  if (typeof slug !== 'string') notFound()
  const post = await getPost(slug)
  if (!post) notFound()
  permanentRedirect(blogURL(post.slug))
}
