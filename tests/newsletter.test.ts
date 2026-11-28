import test from 'node:test'
import assert from 'node:assert/strict'
import { subscriptionInput, allowSubscriptionAttempt } from '../src/lib/newsletter'
import { blogURL, absoluteBlogURL, mainURL } from '../src/lib/urls'

test('newsletter requires explicit consent and normalises email before deduplication', () => {
  assert.deepEqual(subscriptionInput({ email: ' Person@Example.COM ', consent: true }), { email: 'person@example.com', consent: true, website: '' })
  for (const value of [null, {}, { email: 'a@example.com', consent: false }, { email: 'a@example.com', consent: 'true' }, { email: 'bad email@example.com', consent: true }, { email: 'a'.repeat(250) + '@example.com', consent: true }]) assert.equal(subscriptionInput(value), null)
})

test('newsletter abuse limit expires without keeping raw identifiers', () => {
  const key = 'test-rate-limit'
  for (let i = 0; i < 8; i++) assert.equal(allowSubscriptionAttempt(key, 1000), true)
  assert.equal(allowSubscriptionAttempt(key, 1001), false)
  assert.equal(allowSubscriptionAttempt(key, 601001), true)
})

test('blog links have one canonical destination in directory and subdomain modes', () => {
  const oldSite = process.env.SITE_URL, oldBlog = process.env.BLOG_URL
  try {
    process.env.SITE_URL = 'https://theproductperson.com'; delete process.env.BLOG_URL
    assert.equal(blogURL(), '/blog')
    assert.equal(blogURL('/subscribe'), '/subscribe')
    assert.equal(absoluteBlogURL('a-product-story'), 'https://theproductperson.com/blog/a-product-story')
    process.env.BLOG_URL = 'https://blog.theproductperson.com'
    assert.equal(absoluteBlogURL(), 'https://blog.theproductperson.com/')
    assert.equal(blogURL('/blog/a-product-story'), 'https://blog.theproductperson.com/p/a-product-story')
    assert.equal(blogURL('?page=2'), 'https://blog.theproductperson.com/?page=2')
    assert.equal(blogURL('/subscribe'), 'https://blog.theproductperson.com/subscribe')
    assert.equal(mainURL('/cv'), 'https://theproductperson.com/cv')
    for (const invalid of ['https://theproductperson.com', 'https://blog.theproductperson.com/path', 'https://user:pass@blog.theproductperson.com', 'ftp://blog.theproductperson.com']) {
      process.env.BLOG_URL = invalid; assert.throws(() => blogURL())
    }
  } finally {
    if (oldSite === undefined) delete process.env.SITE_URL; else process.env.SITE_URL = oldSite
    if (oldBlog === undefined) delete process.env.BLOG_URL; else process.env.BLOG_URL = oldBlog
  }
})
