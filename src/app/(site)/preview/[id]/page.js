import { headers } from 'next/headers'
import { notFound, redirect } from 'next/navigation'
import { getCMS, siteURL } from '@/lib/cms'
import Article from '@/components/Article'
import PreviewRefresh from '@/components/PreviewRefresh'

export const metadata = { title: 'Draft preview', robots: { index: false, follow: false } }
export const dynamic = 'force-dynamic'
export default async function Preview({ params }) {
  const cms = await getCMS()
  const { user } = await cms.auth({ headers: await headers() })
  if (!user) redirect('/admin/login')
  const { id } = await params
  if (!/^\d+$/.test(id)) notFound()
  let post
  try { post = await cms.findByID({ collection: 'posts', id: Number(id), draft: true, overrideAccess: false, user, depth: 2 }) }
  catch (error) { if (error.status === 404) notFound(); throw error }
  return <><PreviewRefresh serverURL={siteURL()} /><Article post={post} preview /></>
}
