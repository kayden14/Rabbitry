import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  const proto = request.headers.get('x-forwarded-proto');
  const host = request.headers.get('host') || '';

  if (
    proto === 'http' &&
    !host.startsWith('localhost') &&
    !host.startsWith('127.0.0.1')
  ) {
    const httpsUrl = new URL(
      `${request.nextUrl.pathname}${request.nextUrl.search}`,
      `https://${host}`
    );
    return NextResponse.redirect(httpsUrl, 308);
  }

  const response = NextResponse.next();
  response.headers.set(
    'Strict-Transport-Security',
    'max-age=63072000; includeSubDomains; preload'
  );
  return response;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
