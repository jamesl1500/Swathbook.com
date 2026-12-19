import { describe, expect, it } from "vitest";
import { readSignupSource, signupPath, signupSource } from "./signup-source";

describe("signup source", () => {
    it.each([
        ["/", "hero", "home:hero"],
        ["/pricing", "header", "pricing:header"],
        ["/features/rain-days", "cta", "features/rain-days:cta"],
    ] as const)("names %s %s", (path, placement, expected) => {
        expect(signupSource(path, placement)).toBe(expected);
        expect(signupPath(path, placement)).toBe(`/auth/signup?from=${expected}`);
        expect(readSignupSource(expected, null)).toBe(expected);
    });

    it("drops anything that isn't one of ours", () => {
        for (const from of ["", "home", "<script>:hero", "me@example.com:hero", `${"a".repeat(200)}:hero`]) expect(readSignupSource(from, null), from).toBeNull();
    });

    it("counts team invites on their own", () => {
        expect(readSignupSource("home:hero", "/invite/abc")).toBe("invite");
    });
});
