// Shared by server-rendered links, metadata and the optional subdomain router.
const publicOrigin = 'https://theproductperson.com'

export function mainOrigin() {
  const configured = process.env.SITE_URL?.trim()
  const url = new URL(configured || (process.env.RAILWAY_ENVIRONMENT_ID ? publicOrigin : 'http://localhost:3000'))
  return url.hostname === 'railway.app' ? publicOrigin : url.origin
}

function legacyRailwayPath(value: string) {
  const url = URL.parse(value)
  if (url && /^https?:$/.test(url.protocol) &&
      (url.hostname === 'railway.app' || url.hostname.endsWith('.up.railway.app'))) {
    return url.pathname + url.search + url.hash
  }
  return value
}

export function localMediaPath(value?: string | null, origin?: string) {
  if (!value) return value
  const url = origin ? URL.parse(value) : null
  const path = url && url.origin === origin ? url.pathname + url.search : legacyRailwayPath(value)
  return path.startsWith('/api/media/file/') ? path : value
}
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

export function postCanonicalURL(slug: string, canonical?: string | null) {
  const path = '/blog/' + slug
  const current = absoluteBlogURL(slug)
  if (!canonical || canonical === new URL(path, mainOrigin()).href || legacyRailwayPath(canonical) === path) {
    return current
  }
  return canonical
}
