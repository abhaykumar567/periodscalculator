import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import jwt from 'jsonwebtoken';

export function middleware(req: NextRequest) {
  if (req.nextUrl.pathname.startsWith('/admin') && !req.nextUrl.pathname.startsWith('/admin/login')) {
    const token = req.cookies.get('cyclecare_admin')?.value;
    if (!token) return NextResponse.redirect(new URL('/admin/login', req.url));
    try {
      jwt.verify(token, process.env.JWT_SECRET || 'dev-secret');
    } catch {
      return NextResponse.redirect(new URL('/admin/login', req.url));
    }
  }
  return NextResponse.next();
}

export const config = { matcher: ['/admin/:path*'] };
