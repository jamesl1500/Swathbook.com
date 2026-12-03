/**
 * no-show-cost.ts
 *
 * The math behind the no-show calculator, kept out of the component so it's
 * easy to test and to reason about. Everything is per year, in whole cents.
 *
 * @module src/libs/marketing/no-show-cost
 * @since 1.0.0
 */

export type NoShowInputs = {
    jobsPerWeek: number;
    /** Average job price, in dollars. */
    averagePrice: number;
    /** Share of booked jobs that no-show or cancel too late to refill, 0 to 100. */
    noShowPercent: number;
    /** Round-trip minutes wasted driving to a job that doesn't happen. */
    wastedDriveMinutes: number;
    /** What an hour on the road costs you (fuel, wear, your time), in dollars. */
    driveCostPerHour: number;
    /** The deposit you'd ask for, 0 to 100% of the price. */
    depositPercent: number;
    /** Weeks a year you work. */
    weeksPerYear: number;
};

export const defaultNoShowInputs: NoShowInputs = {
    jobsPerWeek: 20,
    averagePrice: 150,
    noShowPercent: 5,
    wastedDriveMinutes: 40,
    driveCostPerHour: 35,
    depositPercent: 25,
    weeksPerYear: 48,
};

/** The range each input is held to; the calculator's fields use the same bounds. */
export const noShowLimits: Record<keyof NoShowInputs, number> = {
    jobsPerWeek: 500,
    averagePrice: 100_000,
    noShowPercent: 100,
    wastedDriveMinutes: 600,
    driveCostPerHour: 1_000,
    depositPercent: 100,
    weeksPerYear: 52,
};

/** Holds a value to 0..the input's limit; blank or invalid input counts as 0. */
export function clampNoShowInput(key: keyof NoShowInputs, value: number) {
    return Number.isFinite(value) ? Math.min(noShowLimits[key], Math.max(0, value)) : 0;
}

export function noShowCost(raw: NoShowInputs) {
    const inputs = Object.fromEntries(
        (Object.keys(noShowLimits) as Array<keyof NoShowInputs>).map((key) => [key, clampNoShowInput(key, raw[key])]),
    ) as NoShowInputs;
    const noShowsPerYear = (inputs.jobsPerWeek * inputs.weeksPerYear * inputs.noShowPercent) / 100;
    const priceCents = Math.round(inputs.averagePrice * 100);
    const lostRevenueCents = Math.round(noShowsPerYear * priceCents);
    const wastedHours = (noShowsPerYear * inputs.wastedDriveMinutes) / 60;
    const driveCostCents = Math.round(wastedHours * inputs.driveCostPerHour * 100);
    // Even if nobody changes their behavior, every no-show leaves its deposit behind.
    const depositsKeptCents = Math.round(noShowsPerYear * priceCents * (inputs.depositPercent / 100));
    return {
        noShowsPerYear,
        lostRevenueCents,
        wastedHours,
        driveCostCents,
        totalCostCents: lostRevenueCents + driveCostCents,
        depositsKeptCents,
    };
}
