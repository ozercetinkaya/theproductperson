import { NextRequest, NextResponse } from 'next/server'
import { blogOrigin, blogURL, mainOrigin } from './lib/urls'

export function proxy(request: NextRequest) {
  const origin = blogOrigin()
  if (!origin) return NextResponse.next()
  const path = request.nextUrl.pathname
  const search = request.nextUrl.search
  const blogHost = request.headers.get('host') === new URL(origin).host
  if (blogHost) {
    if (path === '/') {
      const url = request.nextUrl.clone(); url.pathname = '/blog'
      return NextResponse.rewrite(url)
    }
    if (path.startsWith('/p/')) {
      const url = request.nextUrl.clone(); url.pathname = '/blog/' + path.slice(3)
      return NextResponse.rewrite(url)
    }
    if (path === '/blog/detail') return NextResponse.next()
    if (path === '/blog' || path.startsWith('/blog/')) return NextResponse.redirect(new URL(blogURL(path) + search), 308)
    if (/^\/(about|projects|cv|admin|preview)(\/|$)/.test(path)) return NextResponse.redirect(new URL(path + search, mainOrigin()), 308)
  } else {
    // Let the existing legacy-ID handler resolve its destination from the CMS.
    if (path === '/blog/detail') return NextResponse.next()
    if (path === '/subscribe' || path === '/blog' || path.startsWith('/blog/')) return NextResponse.redirect(new URL(blogURL(path) + search), 308)
  }
  return NextResponse.next()
}

export const config = { matcher: ['/((?!_next/static|_next/image|favicon.ico|api/).*)'] }
