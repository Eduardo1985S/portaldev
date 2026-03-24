import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { decrypt } from '@/lib/session';

const protectedRoutes = ['/'];
const redirectRoutes = ['/login'];
const authRoutes = ['/change-password'];

export async function middleware(request: NextRequest) {
  const session = request.cookies.get('session')?.value;
  let parsedSession = null;

  if (session) {
    parsedSession = await decrypt(session);
  }

  const { pathname } = request.nextUrl;

  const isProtectedRoute = protectedRoutes.includes(pathname) || pathname.startsWith('/dashboard') || pathname.startsWith('/admin');
  const isRedirectRoute = redirectRoutes.includes(pathname);
  
  // Se não tem sessão e tentou acessar rota protegida, vai pro login
  if (!parsedSession && isProtectedRoute) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // Se tem sessão...
  if (parsedSession && parsedSession.user) {
    const user = parsedSession.user;

    // Se está no login, manda pra home
    if (isRedirectRoute) {
      if (user.mustChangePassword) {
        return NextResponse.redirect(new URL('/change-password', request.url));
      } else {
        return NextResponse.redirect(new URL('/', request.url));
      }
    }

    // Se a senha DEVE ser mudada, bloqueia o acesso a qualquer outra página além do /change-password
    if (user.mustChangePassword && pathname !== '/change-password' && !pathname.startsWith('/api/') && !pathname.startsWith('/_next/') && !pathname.match(/\.(.*)$/)) {
      return NextResponse.redirect(new URL('/change-password', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
