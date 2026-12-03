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

const clamp = (value: number, min: number, max: number) => (Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : min);

export function noShowCost(raw: NoShowInputs) {
    const inputs: NoShowInputs = {
        jobsPerWeek: clamp(raw.jobsPerWeek, 0, 500),
        averagePrice: clamp(raw.averagePrice, 0, 100_000),
        noShowPercent: clamp(raw.noShowPercent, 0, 100),
        wastedDriveMinutes: clamp(raw.wastedDriveMinutes, 0, 600),
        driveCostPerHour: clamp(raw.driveCostPerHour, 0, 1_000),
        depositPercent: clamp(raw.depositPercent, 0, 100),
        weeksPerYear: clamp(raw.weeksPerYear, 0, 52),
    };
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
