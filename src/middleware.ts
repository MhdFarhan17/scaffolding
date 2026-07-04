import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Handle root route redirection to default locale
  if (pathname === '/') {
    return NextResponse.redirect(new URL('/id', request.url));
  }
  
  // Apply middleware only to /admin routes
  if (pathname.includes('/admin') && !pathname.includes('/admin/login')) {
    const session = request.cookies.get('scaffoldpro_admin_session');
    
    if (!session) {
      // Redirect to login if not authenticated
      // Preserve the locale if it exists (e.g. /id/admin -> /id/admin/login)
      const locale = pathname.split('/')[1];
      const validLocales = ['en', 'id'];
      
      const targetLocale = validLocales.includes(locale) ? locale : 'id';
      const loginUrl = new URL(`/${targetLocale}/admin/login`, request.url);
      
      return NextResponse.redirect(loginUrl);
    }
  }
  
  return NextResponse.next();
}

export const config = {
  matcher: [
    // Match all request paths except for the ones starting with:
    // - api (API routes)
    // - _next/static (static files)
    // - _next/image (image optimization files)
    // - favicon.ico (favicon file)
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
