import { createHash } from 'node:crypto'

export function subscriptionInput(value: unknown): { email: string; consent: true; website: string } | null {
  if (!value || typeof value !== 'object') return null
  const input = value as Record<string, unknown>
  if (typeof input.email !== 'string' || input.consent !== true || (input.website != null && typeof input.website !== 'string')) return null
  const email = input.email.trim().toLowerCase()
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return null
  return { email, consent: true, website: String(input.website || '') }
}

// Bounded, short-lived abuse guard. The unique database index remains authoritative.
const buckets = new Map<string, { count: number; expires: number }>()
export function allowSubscriptionAttempt(identifier: string, now = Date.now()) {
  for (const [key, value] of buckets) if (value.expires <= now) buckets.delete(key)
  const key = createHash('sha256').update(identifier).digest('hex')
  const current = buckets.get(key)
  if (current && current.count >= 8) return false
  if (!current && buckets.size >= 5000) return false
  buckets.set(key, { count: (current?.count || 0) + 1, expires: current?.expires || now + 600_000 })
  return true
}
