import { NextRequest, NextResponse } from 'next/server'
import { getCMS } from '@/lib/cms'
import { mainOrigin, blogOrigin } from '@/lib/urls'
import { allowSubscriptionAttempt, subscriptionInput } from '@/lib/newsletter'

export const runtime = 'nodejs'
const reply = (body: object, status = 200) => NextResponse.json(body, { status, headers: { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' } })
export async function POST(request: NextRequest) {
  const allowed = [new URL(mainOrigin()).origin, blogOrigin()].filter(Boolean)
  if (!allowed.includes(request.headers.get('origin'))) return reply({ error: 'Please use the subscription form on this site.' }, 403)
  if (!request.headers.get('content-type')?.includes('application/json')) return reply({ error: 'Invalid request.' }, 415)
  if (Number(request.headers.get('content-length') || 0) > 2048) return reply({ error: 'Request too large.' }, 413)
  const chunks: Uint8Array[] = []
  let length = 0
  const reader = request.body?.getReader()
  if (!reader) return reply({ error: 'Please enter your email address.' }, 400)
  try {
    while (true) {
      const chunk = await reader.read()
      if (chunk.done) break
      length += chunk.value.byteLength
      if (length > 2048) { await reader.cancel(); return reply({ error: 'Request too large.' }, 413) }
      chunks.push(chunk.value)
    }
  } finally { reader.releaseLock() }
  let input
  try { input = subscriptionInput(JSON.parse(Buffer.concat(chunks).toString('utf8'))) } catch { return reply({ error: 'Invalid request.' }, 400) }
  if (!input) return reply({ error: 'Enter a valid email and agree to receive Product Notes.' }, 400)
  const success = { message: 'Thanks — your request has been received. If you’re already on the list, we’ll keep your existing subscription.' }
  if (input.website) return reply(success)
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  if (!allowSubscriptionAttempt(ip)) return reply({ error: 'Too many attempts. Please try again in a few minutes.' }, 429)
  try {
    const cms = await getCMS()
    const existing = await cms.find({ collection: 'subscribers', overrideAccess: true, limit: 1, depth: 0, where: { email: { equals: input.email } } })
    // A public repeat request must never reactivate someone who opted out.
    if (!existing.docs.length) {
      try {
        await cms.create({ collection: 'subscribers', overrideAccess: true, data: { email: input.email, status: 'subscribed', consentedAt: new Date().toISOString(), consentVersion: 'product-notes-v1', source: 'subscribe-page' } })
      } catch (error) {
        const duplicate = await cms.find({ collection: 'subscribers', overrideAccess: true, limit: 1, depth: 0, where: { email: { equals: input.email } } })
        if (!duplicate.docs.length) throw error
      }
    }
    return reply(success)
  } catch {
    return reply({ error: 'We couldn’t save your request. Please try again shortly.' }, 503)
  }
}
