import test from 'node:test'
import assert from 'node:assert/strict'
import { slugify, jsonLD, pageNumber, isHTTPUrl, readingMinutes, safeLink } from '../src/lib/content-utils'
import { adminOnly, publishedOnly } from '../src/cms/access'

test('slug generation handles Turkish characters and untrusted punctuation', () => {
  assert.equal(slugify('Özer: Ürün & İçgörü / 2026'), 'ozer-urun-icgoru-2026')
  assert.equal(slugify('İş Akışı'), 'is-akisi')
})
test('structured data cannot terminate its script element', () => {
  const result = jsonLD({ title: '</script><script>alert(1)</script>' })
  assert.equal(result.includes('<'), false)
  assert.equal(JSON.parse(result).title, '</script><script>alert(1)</script>')
})
test('pagination rejects invalid or excessive pages', () => {
  for (const input of ['nope', '-1', '1.5', '10001', undefined]) assert.equal(pageNumber(input), 1)
  assert.equal(pageNumber('3'), 3)
})
test('only HTTP canonical URLs are accepted', () => {
  assert.ok(isHTTPUrl('https://example.com/post'))
  assert.equal(isHTTPUrl('javascript:alert(1)'), false)
  assert.equal(isHTTPUrl('/relative'), false)
})
test('read time derives from content', () => {
  assert.equal(readingMinutes({ root: { children: [{ text: 'word '.repeat(440) }] } }), 2)
})
test('write access requires an authenticated user and anonymous drafts are denied', () => {
  assert.equal(adminOnly({ req: { user: null } } as any), false)
  assert.equal(adminOnly({ req: { user: { id: 1 } } } as any), true)
  assert.equal(publishedOnly({ req: { user: null, query: { draft: 'true' } } } as any), false)
  assert.deepEqual(publishedOnly({ req: { user: null, query: {} } } as any), { _status: { equals: 'published' } })
})

test('article links reject executable protocols and preserve useful links', () => {
  assert.equal(safeLink('javascript:alert(1)'), undefined)
  assert.equal(safeLink('data:text/html,test'), undefined)
  assert.equal(safeLink('//untrusted.example'), undefined)
  assert.equal(safeLink('/blog/article'), '/blog/article')
  assert.equal(safeLink('mailto:hello@example.com'), 'mailto:hello@example.com')
})
