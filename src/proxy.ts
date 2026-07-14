import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import createMiddleware from 'next-intl/middleware'
import { routing } from './i18n/routing'

const intlMiddleware = createMiddleware(routing)

export default async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl

  if (pathname.startsWith('/_next') || pathname.startsWith('/_vercel') || /\.\w+$/.test(pathname)) {
    return intlMiddleware(req)
  }

  try {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    if (!url || !key) return intlMiddleware(req)

    const res = await fetch(
      `${url}/rest/v1/site_settings?key=eq.maintenance&select=value`,
      { headers: { apikey: key, Authorization: `Bearer ${key}` } }
    )

    if (res.ok) {
      const data = await res.json()
      if (data?.[0]?.value?.enabled === true) {
        const url = req.nextUrl.clone()
        url.pathname = '/maintenance'
        return NextResponse.rewrite(url)
      }
    }
  } catch {}

  return intlMiddleware(req)
}

export const config = {
  matcher: ['/', '/(ru|en)/:path*', '/((?!api|admin|maintenance|_next|_vercel|.*\\..*).*)'],
}
