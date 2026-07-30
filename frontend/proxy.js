import { NextResponse } from 'next/server';

export function proxy(request) {
  const userToken = request.cookies.get('userToken')?.value;
  const url = request.nextUrl.clone();

  if (url.pathname.startsWith('/dashboard') && !userToken) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  if (url.pathname.startsWith('/login') && userToken) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/login'],
};
