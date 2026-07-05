import createMiddleware from 'next-intl/middleware';
import { NextRequest, NextResponse } from 'next/server';
import { jwtVerify } from 'jose';
import { routing } from './i18n/routing';

const intlMiddleware = createMiddleware(routing);

const SESSION_COOKIE = 'ihoflaz_admin';

export default async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Admin: locale'siz, kendi oturum korumasıyla
  if (pathname.startsWith('/admin')) {
    if (pathname === '/admin/login') {
      return NextResponse.next();
    }
    const token = req.cookies.get(SESSION_COOKIE)?.value;
    if (token) {
      try {
        await jwtVerify(
          token,
          new TextEncoder().encode(process.env.AUTH_SECRET)
        );
        return NextResponse.next();
      } catch {
        // düşer: login'e yönlendir
      }
    }
    const loginUrl = new URL('/admin/login', req.url);
    return NextResponse.redirect(loginUrl);
  }

  return intlMiddleware(req);
}

export const config = {
  // api, _next ve uzantılı dosyalar hariç her şey
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)']
};
