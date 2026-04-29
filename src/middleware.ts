import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const roleCookie = request.cookies.get('auth_role');
  const role = roleCookie?.value;

  const pathname = request.nextUrl.pathname;

  // Protect Owner Routes
  if (pathname.startsWith('/owner')) {
    if (!role) {
      return NextResponse.redirect(new URL('/signin', request.url));
    }
    if (role !== 'owner') {
      return NextResponse.redirect(new URL('/employee', request.url));
    }
  }

  // Protect Employee Routes
  if (pathname.startsWith('/employee')) {
    if (!role) {
      return NextResponse.redirect(new URL('/signin', request.url));
    }
    if (role !== 'employee') {
      return NextResponse.redirect(new URL('/owner', request.url));
    }
  }

  // Prevent logged in users from seeing signin/signup
  if (pathname === '/signin' || pathname === '/signup') {
    if (role === 'owner') {
      return NextResponse.redirect(new URL('/owner', request.url));
    }
    if (role === 'employee') {
      return NextResponse.redirect(new URL('/employee', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/owner/:path*', '/employee/:path*', '/signin', '/signup'],
};
