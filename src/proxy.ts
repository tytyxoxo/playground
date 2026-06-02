import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  // Check for the auth-token cookie
  const authToken = request.cookies.get('auth-token');

  // If we're trying to access the dashboard and don't have a token, redirect to login
  if (request.nextUrl.pathname.startsWith('/dashboard')) {
    if (!authToken) {
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  // If we're trying to access login but already have a token, redirect to dashboard
  if (request.nextUrl.pathname.startsWith('/login')) {
    if (authToken) {
      return NextResponse.redirect(new URL('/dashboard', request.url));
    }
  }

  // If we're at the homepage and have a token, redirect to dashboard
  if (request.nextUrl.pathname === '/') {
    if (authToken) {
      return NextResponse.redirect(new URL('/dashboard', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/login', '/'],
};
