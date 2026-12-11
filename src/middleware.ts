import { NextRequest, NextResponse } from 'next/server';
import { DEFAULT_COUNTRY, fetchCountries, isSupportedCountry } from '@/shared/data/countries';

export const config = {
  matcher: ['/((?!_next|api|images|favicon.svg|robots.txt|sitemap.xml|manifest.webmanifest).*)'],
};

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const firstSegment = (pathname.split('/')[1] ?? '').toLowerCase();

  if (firstSegment) {
    if (isSupportedCountry(firstSegment)) {
      return NextResponse.next();
    }
    const countries = await fetchCountries();
    if (countries.some((c) => c.code.toLowerCase() === firstSegment)) {
      return NextResponse.next();
    }
  }

  const url = request.nextUrl.clone();
  url.pathname = `/${DEFAULT_COUNTRY}${pathname === '/' ? '' : pathname}`;
  return NextResponse.redirect(url);
}
