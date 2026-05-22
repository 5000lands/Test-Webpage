import { NextResponse, type NextRequest } from 'next/server';
import { getSessionFromRequest } from '@/lib/auth-edge';

// Routes that require authentication
const PROTECTED_PREFIXES = ['/dashboard', '/kyc', '/onboarding', '/listings/new'];

export async function middleware(req: NextRequest) {
  const pathname = req.nextUrl.pathname;

  // Check if route needs protection
  const isProtected = PROTECTED_PREFIXES.some((p) => pathname.startsWith(p));
  if (!isProtected) return NextResponse.next();

  const session = await getSessionFromRequest(req);
  if (!session) {
    const loginUrl = new URL('/auth/login', req.url);
    loginUrl.searchParams.set('next', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Role-based access for dashboards
  if (pathname.startsWith('/dashboard/')) {
    const segments = pathname.split('/');
    const requestedRole = segments[2]; // /dashboard/{role}
    if (requestedRole && ['buyer', 'seller', 'agent', 'admin'].includes(requestedRole)) {
      if (session.role !== requestedRole && session.role !== 'admin') {
        // Redirect to the correct role's dashboard
        return NextResponse.redirect(new URL(`/dashboard/${session.role}`, req.url));
      }
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/kyc/:path*', '/onboarding/:path*', '/listings/new/:path*'],
};
