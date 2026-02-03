// middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const token = request.cookies.get('access_token')?.value;
  const { pathname } = request.nextUrl;

  // 1. Public routes (Auth)
//   if (!token && (pathname.startsWith('/dashboard') || pathname.startsWith('/admin'))) {
//     return NextResponse.redirect(new URL('/signin', request.url));
//   }

  if (token) {
    // Basic decode of the JWT (without verifying signature for speed) 
    // to check the role claim. Signature verification happens at the NestJS API level.
    const payload = JSON.parse(atob(token.split('.')[1])); 
    const role = payload.role;

    // 2. Protect Admin folder
    if (pathname.startsWith('/admin') && role !== 'ADMIN') {
      return NextResponse.redirect(new URL('/dashboard', request.url));
    }

    // 3. Protect Creator folder
    const creatorRoutes = ['/dashboard', '/games', '/earnings', '/analytics'];
    if (creatorRoutes.some(path => pathname.startsWith(path)) && role !== 'CREATOR' && role !== 'ADMIN') {
      return NextResponse.redirect(new URL('/signin', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};