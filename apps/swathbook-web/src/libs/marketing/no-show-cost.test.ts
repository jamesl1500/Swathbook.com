import { describe, expect, it } from "vitest";
import { defaultNoShowInputs, noShowCost } from "./no-show-cost";

describe("noShowCost", () => {
    it("adds up lost jobs and wasted driving over a year", () => {
        // 20 jobs x 48 weeks x 5% = 48 no-shows.
        const result = noShowCost(defaultNoShowInputs);
        expect(result.noShowsPerYear).toBe(48);
        expect(result.lostRevenueCents).toBe(48 * 150_00);
        expect(result.wastedHours).toBe(32); // 48 x 40 minutes
        expect(result.driveCostCents).toBe(32 * 35_00);
        expect(result.totalCostCents).toBe(48 * 150_00 + 32 * 35_00);
        expect(result.depositsKeptCents).toBe(48 * 150_00 * 0.25);
    });

    it("treats blank or silly input as the nearest sensible value", () => {
        const result = noShowCost({ ...defaultNoShowInputs, jobsPerWeek: Number.NaN, noShowPercent: 250 });
        expect(result.noShowsPerYear).toBe(0);
        expect(noShowCost({ ...defaultNoShowInputs, noShowPercent: 250 }).noShowsPerYear).toBe(20 * 48);
        expect(noShowCost({ ...defaultNoShowInputs, averagePrice: -10 }).lostRevenueCents).toBe(0);
    });
});
