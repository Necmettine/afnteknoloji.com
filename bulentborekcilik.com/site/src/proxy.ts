import { NextResponse, type NextRequest } from 'next/server'

/** Tells the layout which language the request is in: `/en/...` is English, everything else Turkish. */
export function proxy(request: NextRequest) {
  const locale = /^\/en(\/|$)/.test(request.nextUrl.pathname) ? 'en' : 'tr'
  const headers = new Headers(request.headers)
  headers.set('x-locale', locale)
  return NextResponse.next({ request: { headers } })
}

export const config = {
  matcher: ['/((?!api|cp|_next|build|assets|favicon|apple-touch-icon|.*\\..*).*)'],
}
