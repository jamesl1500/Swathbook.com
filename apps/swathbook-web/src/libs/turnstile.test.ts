// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/headers", () => ({ headers: vi.fn(async () => new Headers({ "x-real-ip": "203.0.113.7" })) }));

import { verifyTurnstile } from "./turnstile";

const fetchMock = vi.fn();
const answer = (body: unknown) => fetchMock.mockResolvedValue(new Response(JSON.stringify(body)));

beforeEach(() => {
    vi.stubEnv("NEXT_PUBLIC_TURNSTILE_SITE_KEY", "site");
    vi.stubEnv("TURNSTILE_SECRET_KEY", "secret");
    vi.stubGlobal("fetch", fetchMock);
    vi.spyOn(console, "warn").mockImplementation(() => {});
    vi.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    fetchMock.mockReset();
});

describe("verifyTurnstile", () => {
    it("sends the token, secret and visitor IP to Cloudflare", async () => {
        answer({ success: true });
        expect(await verifyTurnstile("token")).toBe(true);
        const body = fetchMock.mock.calls[0][1].body as URLSearchParams;
        expect(Object.fromEntries(body)).toEqual({ secret: "secret", response: "token", remoteip: "203.0.113.7" });
    });

    it("refuses a missing, oversized or rejected token", async () => {
        expect(await verifyTurnstile("")).toBe(false);
        expect(await verifyTurnstile(null)).toBe(false);
        expect(await verifyTurnstile("x".repeat(2049))).toBe(false);
        expect(fetchMock).not.toHaveBeenCalled();
        answer({ success: false, "error-codes": ["timeout-or-duplicate"] });
        expect(await verifyTurnstile("token")).toBe(false);
    });

    it("fails closed when Cloudflare can't be reached", async () => {
        fetchMock.mockRejectedValue(new Error("offline"));
        expect(await verifyTurnstile("token")).toBe(false);
    });

    it("is off unless both keys are set", async () => {
        vi.stubEnv("NEXT_PUBLIC_TURNSTILE_SITE_KEY", "");
        expect(await verifyTurnstile("")).toBe(true);
        vi.stubEnv("NEXT_PUBLIC_TURNSTILE_SITE_KEY", "site");
        vi.stubEnv("TURNSTILE_SECRET_KEY", "");
        expect(await verifyTurnstile("")).toBe(true);
        expect(fetchMock).not.toHaveBeenCalled();
    });
});
