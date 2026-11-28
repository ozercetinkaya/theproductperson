// Shared by server-rendered links, metadata and the optional subdomain router.
export const mainOrigin = () => (process.env.SITE_URL || 'http://localhost:3000').replace(/\/$/, '')
export function blogOrigin() {
  const value = process.env.BLOG_URL?.trim()
  if (!value) return null
  const url = new URL(value)
  if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password || url.search || url.hash || url.pathname !== '/' || url.host === new URL(mainOrigin()).host) {
    throw new Error('BLOG_URL must be a separate http(s) origin without a path, query or credentials.')
  }
  return url.origin
}
export const mainURL = (path = '/') => blogOrigin() ? new URL(path, mainOrigin()).href : path
export function blogURL(path = '') {
  const origin = blogOrigin()
  if (path === '/subscribe') return origin ? origin + '/subscribe' : '/subscribe'
  const suffix = path.replace(/^\/blog(?=\/|\?|$)/, '')
  if (!suffix || suffix === '/') return origin || '/blog'
  if (suffix.startsWith('?') || suffix.startsWith('#')) return (origin ? origin + '/' : '/blog') + suffix
  return origin ? origin + '/p/' + suffix.replace(/^\//, '') : '/blog/' + suffix.replace(/^\//, '')
}
export const absoluteBlogURL = (path = '') => new URL(blogURL(path), mainOrigin()).href
