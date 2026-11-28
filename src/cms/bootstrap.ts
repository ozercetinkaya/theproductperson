import type { Payload } from 'payload'

export async function bootstrapAdmin(payload: Payload): Promise<void> {
  const required = Boolean(process.env.RAILWAY_ENVIRONMENT_ID) || process.env.REQUIRE_ADMIN_BOOTSTRAP === 'true'
  const email = process.env.INITIAL_ADMIN_EMAIL
  const password = process.env.INITIAL_ADMIN_PASSWORD
  if (!required && !email && !password) return

  const { totalDocs } = await payload.count({ collection: 'users', overrideAccess: true })
  if (totalDocs > 0) return
  if (!email || !password || password.length < 20) {
    throw new Error('First deployment requires INITIAL_ADMIN_EMAIL and INITIAL_ADMIN_PASSWORD (at least 20 characters).')
  }
  await payload.create({
    collection: 'users', overrideAccess: true,
    data: { name: 'Özer Çetinkaya', email, password },
  })
}
