import { createMiddlewareClient } from '@supabase/auth-helpers-nextjs';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import type { Database } from '@/types/supabase';
import { hasAppAccess, isAdminEmail } from '@/lib/subscription';

const publicRoutes = [
  '/',
  '/auth/login',
  '/auth/signup',
  '/auth/callback',
  '/checkout-success',
  '/privacy',
  '/terms',
  '/data-deletion',
  '/pricing',
  '/contact',
  '/about',
  '/for-agents',
  '/agents',
];

const publicPathPrefixes = ['/lead/', '/open-house/', '/agent/', '/agents/', '/book/'];

const publicApiPrefixes = [
  '/api/stripe/checkout',
  '/api/stripe/verify-checkout',
  '/api/stripe/webhook',
  '/api/leads',
  '/api/booking/',
  '/api/contact',
  '/api/cron/',
  '/api/ads/google/callback',
  '/api/ads/meta/callback',
  '/api/meta/callback',
  '/api/meta/deauthorize',
  '/api/meta/data-deletion',
  '/api/public/listing-photo/',
  '/api/calendar/google/callback',
  '/api/calendar/outlook/callback',
];

/*
 * Relaunch scope: Oikaro is now owner lookup (property research + skip trace) and CMA only.
 * Everything else stays in the codebase but is unreachable, so it can come back later.
 */
const ALLOWED_DASHBOARD_PREFIXES = [
  '/dashboard/property-research',
  '/dashboard/market-analysis',
  '/dashboard/account',
];
const DASHBOARD_HOME = '/dashboard/property-research';

/** Public pages for retired features (agent profiles, lead forms, booking, feature tours). */
const HIDDEN_PUBLIC_PREFIXES = [
  '/lead/',
  '/open-house/',
  '/agent/',
  '/agents',
  '/book/',
  '/for-agents',
  '/products',
  '/integrations',
];

/** APIs for retired features: blocked so nobody can run up API bills through them. */
const HIDDEN_API_PREFIXES = [
  '/api/projects',
  '/api/ads',
  '/api/leads',
  '/api/transactions',
  '/api/calendar',
  '/api/conversations',
  '/api/ai',
  '/api/tasks',
  '/api/open-houses',
  '/api/booking',
  '/api/brand-kit',
  '/api/sequence-templates',
  '/api/clients',
  '/api/reminders',
  '/api/search',
  '/api/dashboard',
  '/api/agent-profile',
  '/api/upload',
  '/api/cron',
  '/api/meta/callback',
  // Pro is no longer sold; extra credits are bought from Plan & Credits instead.
  '/api/stripe/upgrade',
  '/api/stripe/setup-starter',
];

function isHiddenDashboardPath(pathname: string): boolean {
  if (!pathname.startsWith('/dashboard')) return false;
  return !ALLOWED_DASHBOARD_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

function isHiddenPublicPath(pathname: string): boolean {
  return HIDDEN_PUBLIC_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(prefix.endsWith('/') ? prefix : `${prefix}/`),
  );
}

function isHiddenApi(pathname: string): boolean {
  return HIDDEN_API_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

const SUBSCRIPTION_OK_COOKIE = 'oikaro_sub_ok';
/** Skip repeated subscription DB lookups while session remains valid. */
const SUBSCRIPTION_CACHE_SECONDS = 120;

function isPublicPath(pathname: string): boolean {
  if (publicRoutes.includes(pathname)) return true;
  return publicPathPrefixes.some((prefix) => pathname.startsWith(prefix));
}

function isPublicApi(pathname: string): boolean {
  if (pathname.startsWith('/api/open-houses/') && pathname.endsWith('/sign-in')) {
    return true;
  }
  return publicApiPrefixes.some((prefix) => pathname.startsWith(prefix));
}

/** Signed-in only, no plan needed: a user whose payment failed must still reach billing to fix it. */
const BILLING_FIX_APIS = ['/api/stripe/portal', '/api/stripe/billing-issue'];

function requiresSubscription(pathname: string): boolean {
  if (BILLING_FIX_APIS.includes(pathname)) return false;
  if (pathname.startsWith('/dashboard')) return true;
  if (pathname.startsWith('/api/') && !isPublicApi(pathname)) return true;
  return false;
}

export async function middleware(req: NextRequest) {
  const pathname = req.nextUrl.pathname;

  if (isHiddenApi(pathname)) {
    return NextResponse.json({ success: false, error: 'Not found' }, { status: 404 });
  }
  if (isHiddenPublicPath(pathname)) {
    return NextResponse.redirect(new URL('/', req.url));
  }
  if (isHiddenDashboardPath(pathname)) {
    return NextResponse.redirect(new URL(DASHBOARD_HOME, req.url));
  }

  if (isPublicPath(pathname)) {
    return NextResponse.next();
  }

  if (pathname.startsWith('/api/') && isPublicApi(pathname)) {
    return NextResponse.next();
  }

  const res = NextResponse.next();
  const supabase = createMiddlewareClient<Database>({ req, res });
  const { data: { session } } = await supabase.auth.getSession();

  if (!session?.user) {
    if (pathname.startsWith('/dashboard')) {
      return NextResponse.redirect(new URL('/auth/login', req.url));
    }
    if (pathname.startsWith('/api/')) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }
    return res;
  }

  if (!requiresSubscription(pathname)) {
    return res;
  }

  const email = session.user.email;
  if (isAdminEmail(email)) {
    res.cookies.set(SUBSCRIPTION_OK_COOKIE, '1', {
      maxAge: SUBSCRIPTION_CACHE_SECONDS,
      path: '/',
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
    });
    return res;
  }

  if (req.cookies.get(SUBSCRIPTION_OK_COOKIE)?.value === '1') {
    return res;
  }

  const { data: userData } = await supabase
    .from('users')
    .select('subscription_status')
    .eq('id', session.user.id)
    .single();

  if (!hasAppAccess(userData?.subscription_status, email)) {
    if (pathname.startsWith('/api/')) {
      return NextResponse.json(
        { success: false, error: 'An active subscription is required.' },
        { status: 403 }
      );
    }
    // Payment failed: send them to update their card, not to pricing (a new plan would double-bill)
    if (userData?.subscription_status === 'past_due') {
      return NextResponse.redirect(new URL('/billing-issue', req.url));
    }
    const pricingUrl = new URL('/pricing', req.url);
    if (pathname !== '/pricing') {
      pricingUrl.searchParams.set('redirect', pathname);
    }
    return NextResponse.redirect(pricingUrl);
  }

  res.cookies.set(SUBSCRIPTION_OK_COOKIE, '1', {
    maxAge: SUBSCRIPTION_CACHE_SECONDS,
    path: '/',
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
  });

  return res;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
