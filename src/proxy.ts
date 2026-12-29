import { NextResponse, type NextRequest } from 'next/server';
import { localPath, parsePath } from './i18n/routes';

/** Public URLs are translated (/hi/sampark). Pages live under /[locale]/… so each request is mapped to one. */
export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const url = req.nextUrl.clone();
  if (pathname === '/en' || pathname.startsWith('/en/')) {
    url.pathname = pathname.slice(3) || '/';
    return NextResponse.redirect(url, 308);
  }
  const { locale, path } = parsePath(pathname);
  const canonical = localPath(locale, path);
  if (canonical !== pathname) {
    url.pathname = canonical;
    return NextResponse.redirect(url, 308);
  }
  url.pathname = `/${locale}${path === '/' ? '' : path}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ['/((?!_next|admin|api|media|.*\\.[a-z0-9]+$).*)'],
};
