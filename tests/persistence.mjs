import { readFileSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'

const fixture = JSON.parse(readFileSync('test-results/persistence.json', 'utf8'))
if (fixture.baseURL !== 'http://localhost:3100') throw new Error('Only the isolated test stack is supported.')
const response = await fetch(`${fixture.baseURL}/api/posts/${fixture.id}`, { headers: { Authorization: `JWT ${fixture.token}` } })
assert.equal(response.status, 200)
const post = await response.json()
const image = await fetch(fixture.mediaURL)
assert.equal(image.status, 200)
const state = { id: post.id, title: post.title, status: post._status, mediaHash: createHash('sha256').update(Buffer.from(await image.arrayBuffer())).digest('hex') }
if (process.argv[2] === 'before') {
  writeFileSync('test-results/persistence-before.json', JSON.stringify(state))
  console.log('Recorded article and media state before container recreation.')
} else {
  assert.deepEqual(state, JSON.parse(readFileSync('test-results/persistence-before.json', 'utf8')))
  console.log('PASS: article, authentication, publication state and exact media bytes survived app/database recreation.')
}
