/**
 * turnstile.ts
 *
 * Server side of Cloudflare Turnstile, for the forms anyone can submit. The
 * widget (components/security/turnstile.tsx) puts a single-use token in the
 * form; the action checks it with Cloudflare before doing anything.
 *
 * Off unless both NEXT_PUBLIC_TURNSTILE_SITE_KEY and TURNSTILE_SECRET_KEY are
 * set, since a secret without a widget would reject everyone.
 *
 * Fails closed: a missing or refused token, or Cloudflare not answering,
 * stops the request.
 *
 * @module src/libs/turnstile
 * @since 1.0.0
 */

import { headers } from "next/headers";
import { clientIp } from "@/libs/rate-limit";

const SITEVERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

/** The field the widget adds to its form. */
export const TURNSTILE_FIELD = "cf-turnstile-response";

export const TURNSTILE_FAILED_MESSAGE = "We couldn't confirm you're human. Wait for the security check to finish, then try again.";

export async function verifyTurnstile(token: unknown): Promise<boolean> {
    const secret = process.env.TURNSTILE_SECRET_KEY;
    if (!secret || !process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY) return true;
    // Cloudflare's tokens are at most 2048 characters.
    if (typeof token !== "string" || !token || token.length > 2048) return false;

    const body = new URLSearchParams({ secret, response: token });
    const ip = clientIp(await headers());
    if (ip) body.set("remoteip", ip);

    try {
        const response = await fetch(SITEVERIFY_URL, { method: "POST", body, signal: AbortSignal.timeout(10_000) });
        const result = (await response.json()) as { success?: boolean; "error-codes"?: string[] };
        if (result.success === true) return true;
        console.warn("[turnstile] token refused", result["error-codes"]?.join(", "));
        return false;
    } catch (error) {
        console.error("[turnstile] couldn't reach siteverify", error instanceof Error ? error.message : error);
        return false;
    }
}
