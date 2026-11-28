import test from 'node:test'
import assert from 'node:assert/strict'
import type { Payload } from 'payload'
import { bootstrapAdmin } from '../src/cms/bootstrap'

async function withEnvironment(values: Record<string, string>, run: () => Promise<void>) {
  const keys = ['RAILWAY_ENVIRONMENT_ID', 'REQUIRE_ADMIN_BOOTSTRAP', 'INITIAL_ADMIN_EMAIL', 'INITIAL_ADMIN_PASSWORD']
  const previous = Object.fromEntries(keys.map(key => [key, process.env[key]]))
  for (const key of keys) { if (values[key]) process.env[key] = values[key]; else delete process.env[key] }
  try { await run() } finally {
    for (const key of keys) { if (previous[key] === undefined) delete process.env[key]; else process.env[key] = previous[key] }
  }
}

test('a fresh Railway deployment fails closed without initial admin credentials', async () => {
  await withEnvironment({ RAILWAY_ENVIRONMENT_ID: 'test' }, async () => {
    const payload = { count: async () => ({ totalDocs: 0 }), create: () => assert.fail('Must not create an unprotected account') } as unknown as Payload
    await assert.rejects(bootstrapAdmin(payload), /INITIAL_ADMIN_EMAIL/)
  })
})

test('a redeployment never resets or replaces an existing administrator', async () => {
  await withEnvironment({ RAILWAY_ENVIRONMENT_ID: 'test', INITIAL_ADMIN_EMAIL: 'different@example.com', INITIAL_ADMIN_PASSWORD: 'test-password-must-not-replace-existing' }, async () => {
    const payload = { count: async () => ({ totalDocs: 1 }), create: () => assert.fail('Existing administrator must be preserved') } as unknown as Payload
    await bootstrapAdmin(payload)
  })
})

test('an empty deployment creates its initial admin from server-only credentials', async () => {
  await withEnvironment({ RAILWAY_ENVIRONMENT_ID: 'test', INITIAL_ADMIN_EMAIL: 'owner@example.com', INITIAL_ADMIN_PASSWORD: 'test-password-only-not-a-real-secret' }, async () => {
    let creations = 0
    const payload = { count: async () => ({ totalDocs: 0 }), create: async ({ data }: { data: { email: string; password: string } }) => {
      assert.equal(data.email, 'owner@example.com')
      assert.equal(data.password, process.env.INITIAL_ADMIN_PASSWORD)
      creations++
    } } as unknown as Payload
    await bootstrapAdmin(payload)
    assert.equal(creations, 1)
  })
})

test('local first-user setup remains available when bootstrap is not configured', async () => {
  await withEnvironment({}, async () => {
    await bootstrapAdmin({ count: () => assert.fail('Local setup should be unchanged') } as unknown as Payload)
  })
})
