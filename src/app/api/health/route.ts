import { getCMS } from '@/lib/cms'

export const dynamic = 'force-dynamic'
export async function GET() {
  try {
    const cms = await getCMS()
    await cms.count({ collection: 'users', overrideAccess: true })
    return Response.json({ status: 'ok' }, { headers: { 'Cache-Control': 'no-store' } })
  } catch {
    return Response.json({ status: 'unavailable' }, { status: 503, headers: { 'Cache-Control': 'no-store' } })
  }
}
