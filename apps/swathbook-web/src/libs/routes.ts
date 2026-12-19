/**
 * routes.ts
 *
 * Every app path in one place, so links, redirects and the proxy stay in sync.
 *
 * @module src/libs/routes
 * @since 1.0.0
 */

export const routes = {
    home: "/",
    features: "/features",
    industries: "/industries",
    pricing: "/pricing",
    about: "/about",
    contact: "/contact",
    investors: "/investors",
    terms: "/terms",
    privacy: "/privacy",
    guides: "/guides",
    noShowCalculator: "/tools/no-show-calculator",

    login: "/auth/login",
    signup: "/auth/signup",
    forgotPassword: "/auth/forgot_password",
    resetPassword: "/auth/reset_password",
    verifyEmail: "/auth/verify_email",
    authConfirm: "/auth/confirm",

    onboarding: "/onboarding",
    addBusiness: "/onboarding?new=1",
    dashboard: "/dashboard",
    schedule: "/dashboard/schedule",
    bookings: "/dashboard/bookings",
    newBooking: "/dashboard/schedule/new",
    availability: "/dashboard/schedule/availability",
    rainDays: "/dashboard/schedule/rain",
    customers: "/dashboard/customers",
    newCustomer: "/dashboard/customers/new",
    dayRoutes: "/dashboard/routes",
    services: "/dashboard/services",
    bookingLink: "/dashboard/link",
    payouts: "/dashboard/payouts",
    account: "/dashboard/account",
    billing: "/dashboard/billing",
    team: "/dashboard/team",
    feedback: "/dashboard/feedback",

    // Customers: find a business, then sign in to see and manage their jobs.
    findBusinesses: "/businesses",
    customerSignIn: "/my/sign-in",
    customerHome: "/my",
    customerJobs: "/my/jobs",
    customerProfile: "/my/profile",
    customerFeedback: "/my/feedback",

    // Swathbook staff only (SWATHBOOK_STAFF_EMAILS).
    feedbackInbox: "/admin/feedback",
    investorInbox: "/admin/investors",
} as const;

/** The landing page for owners in one trade, e.g. /for/lawn-care. */
export const tradeLandingPath = (trade: string) => `/for/${trade}`;
/** One feature's page, e.g. /features/route-planning. */
export const featurePath = (slug: string) => `${routes.features}/${slug}`;
/** One plan's pricing page, e.g. /pricing/solo. */
export const planPath = (slug: string) => `${routes.pricing}/${slug}`;
/** One guide, e.g. /guides/plan-a-service-route. */
export const guidePath = (slug: string) => `${routes.guides}/${slug}`;

/** The public directory of businesses in one trade, e.g. /businesses/lawn-care. */
export const tradeDirectoryPath = (trade: string) => `${routes.findBusinesses}/${trade}`;
/** One of the signed-in customer's jobs. */
export const customerJobPath = (id: string) => `${routes.customerJobs}/${id}`;

/** Where an emailed team invite lands. */
export const invitePath = (token: string) => `/invite/${token}`;

export const bookingPath = (id: string) => `${routes.schedule}/${id}`;
export const customerPath = (id: string) => `${routes.customers}/${id}`;
/** The customer's own page for a booking (status, pay deposit/balance). */
export const customerBookingPath = (token: string) => `/booking/${token}`;
/** A business's public booking page. */
export const businessPagePath = (slug: string) => `/l/${slug}`;

/** Signed-out visitors are sent to log in. */
export const protectedPaths = [routes.onboarding, routes.dashboard, routes.feedbackInbox];

/** Signed-in users skip straight past these. */
export const guestOnlyPaths = [routes.login, routes.signup, routes.forgotPassword];

/**
 * The customer area. Signed-out visitors go to the customer sign-in (an
 * emailed code), not the business login; signed-in visitors skip the sign-in.
 */
export const customerPaths = [routes.customerHome];
export const customerGuestOnlyPaths = [routes.customerSignIn];

export function matchesPath(pathname: string, paths: readonly string[]) {
    return paths.some((path) => pathname === path || pathname.startsWith(`${path}/`));
}

const NEXT_BASE = "https://next.invalid";

/**
 * Returns `value` only if it's a same-site relative path, guarding `?next=` against open redirects.
 *
 * It's resolved the way a browser resolves it, so tricks that look like a path
 * but aren't ("//evil", "/\evil", "/<tab>/evil": browsers drop tabs and
 * newlines and read "\" as "/") are caught by the origin check.
 */
export function safeNextPath(value: unknown): string | null {
    if (typeof value !== "string" || !value.startsWith("/")) return null;
    let url: URL;
    try {
        url = new URL(value, NEXT_BASE);
    } catch {
        return null;
    }
    if (url.origin !== NEXT_BASE) return null;
    return `${url.pathname}${url.search}${url.hash}`;
}
