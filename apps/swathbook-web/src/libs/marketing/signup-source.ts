/**
 * signup-source.ts
 *
 * Which page and which button a signup came from, e.g. "pricing:header" or
 * "features/rain-days:hero". It travels to /auth/signup as ?from= and is kept
 * on the new account (user metadata: signup_source), so signups and launched
 * businesses can be compared by page: supabase/queries/signup-sources.sql.
 *
 * @module src/libs/marketing/signup-source
 * @since 1.0.0
 */

import { routes } from "@/libs/routes";

export const SIGNUP_SOURCE_PARAM = "from";

export type SignupPlacement = "header" | "menu" | "footer" | "hero" | "preview" | "cta" | "sticky" | "plan" | "fees" | "aside" | "link";

/** "/pricing" + "header" -> "pricing:header"; the home page is "home". */
export function signupSource(pathname: string, placement: SignupPlacement) {
    return `${pathname.replace(/^\/+|\/+$/g, "") || "home"}:${placement}`;
}

export function signupPath(pathname: string, placement: SignupPlacement) {
    return `${routes.signup}?${SIGNUP_SOURCE_PARAM}=${signupSource(pathname, placement)}`;
}

/**
 * The source to store, or null when there isn't one (typed the address, came
 * from the login page). Anyone can edit the URL, so only our own shape passes.
 */
export function readSignupSource(from: string, next: string | null): string | null {
    if (next?.startsWith("/invite/")) return "invite";
    return /^[a-z0-9][a-z0-9/_-]{0,79}:[a-z]{1,20}$/.test(from) ? from : null;
}
