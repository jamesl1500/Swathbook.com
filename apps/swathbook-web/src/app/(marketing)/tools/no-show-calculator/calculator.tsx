"use client";

import { useState } from "react";
import { Field, Input } from "@/components/ui/field";
import { clampNoShowInput, defaultNoShowInputs, noShowCost, noShowLimits, type NoShowInputs } from "@/libs/marketing/no-show-cost";
import { formatCents } from "@/libs/utils";

/** `unit` completes the accessible name, since the visible $ / % / min marks are decorative. */
const fields: Array<{ key: keyof NoShowInputs; label: string; unit?: string; hint: string; suffix?: string; prefix?: string; step?: number }> = [
  { key: "jobsPerWeek", label: "Jobs per week", hint: "Across your whole business." },
  { key: "averagePrice", label: "Average job price", unit: "in dollars", hint: "What a typical job brings in.", prefix: "$" },
  { key: "noShowPercent", label: "No-shows and late cancels", unit: "as a percent of jobs", hint: "Jobs you can't refill in time. 2 to 10% is common.", suffix: "%", step: 0.5 },
  { key: "wastedDriveMinutes", label: "Wasted drive per no-show", unit: "in minutes", hint: "There and back, in minutes.", suffix: "min" },
  { key: "driveCostPerHour", label: "Cost of an hour on the road", unit: "in dollars", hint: "Fuel, wear and your time.", prefix: "$" },
  { key: "depositPercent", label: "Deposit you'd ask for", unit: "as a percent of the price", hint: "Of the job price, paid at booking.", suffix: "%" },
];

/** Recalculates as you type; nothing is sent anywhere. */
export function NoShowCalculator() {
  const [inputs, setInputs] = useState<Record<keyof NoShowInputs, string>>(
    () => Object.fromEntries(Object.entries(defaultNoShowInputs).map(([key, value]) => [key, String(value)])) as Record<keyof NoShowInputs, string>,
  );
  const result = noShowCost(
    Object.fromEntries(Object.entries(inputs).map(([key, value]) => [key, Number(value)])) as NoShowInputs,
  );
  const dollars = (cents: number) => formatCents(Math.round(cents / 100) * 100).replace(/\.00$/, "");

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
      <form className="grid gap-5 rounded-[1.75rem] border border-line bg-card p-6 sm:grid-cols-2 sm:p-8" onSubmit={(event) => event.preventDefault()}>
        {fields.map((field) => {
          const id = `calc-${field.key}`;
          return (
            <Field
              key={field.key}
              label={
                <>
                  {field.label}
                  {field.unit ? <span className="sr-only"> ({field.unit})</span> : null}
                </>
              }
              htmlFor={id}
              hint={field.hint}
            >
              <div className="relative">
                {field.prefix ? (
                  <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-soft" aria-hidden="true">
                    {field.prefix}
                  </span>
                ) : null}
                <Input
                  id={id}
                  aria-label={`${field.label}${field.prefix === "$" ? " in dollars" : field.suffix === "%" ? " in percent" : field.suffix === "min" ? " in minutes" : ""}`}
                  type="number"
                  inputMode="decimal"
                  min={0}
                  max={noShowLimits[field.key]}
                  step={field.step ?? 1}
                  value={inputs[field.key]}
                  onChange={(event) => {
                    // Show the value the estimate actually uses: anything past a bound snaps to it.
                    const { value } = event.target;
                    const number = Number(value);
                    const shown = value === "" || clampNoShowInput(field.key, number) === number ? value : String(clampNoShowInput(field.key, number));
                    setInputs((current) => ({ ...current, [field.key]: shown }));
                  }}
                  className={field.prefix ? "pl-8" : field.suffix ? "pr-12" : undefined}
                />
                {field.suffix ? (
                  <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-sm text-ink-soft" aria-hidden="true">
                    {field.suffix}
                  </span>
                ) : null}
              </div>
            </Field>
          );
        })}
      </form>

      <div className="flex flex-col gap-4 lg:sticky lg:top-24 lg:self-start" aria-live="polite">
        <div className="rounded-[1.75rem] bg-brand-700 p-7 text-paper">
          <p className="text-sm font-semibold text-sky">No-shows cost you about</p>
          <p className="mt-1 font-display text-5xl font-extrabold tracking-tight">
            {dollars(result.totalCostCents)}
            <span className="ml-2 text-lg font-semibold text-paper/80">a year</span>
          </p>
          <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
            <div>
              <dt className="text-paper/80">Jobs lost</dt>
              <dd className="mt-0.5 text-xl font-bold">{Math.round(result.noShowsPerYear)}</dd>
            </div>
            <div>
              <dt className="text-paper/80">Revenue lost</dt>
              <dd className="mt-0.5 text-xl font-bold">{dollars(result.lostRevenueCents)}</dd>
            </div>
            <div>
              <dt className="text-paper/80">Hours driven for nothing</dt>
              <dd className="mt-0.5 text-xl font-bold">{Math.round(result.wastedHours)}</dd>
            </div>
            <div>
              <dt className="text-paper/80">Cost of that driving</dt>
              <dd className="mt-0.5 text-xl font-bold">{dollars(result.driveCostCents)}</dd>
            </div>
          </dl>
        </div>
        <div className="rounded-[1.75rem] border border-brand-200 bg-brand-50 p-7">
          <p className="text-sm font-semibold text-brand-700">With a deposit at booking</p>
          <p className="mt-1 font-display text-3xl font-extrabold text-ink">{dollars(result.depositsKeptCents)} kept</p>
          <p className="mt-2 leading-relaxed text-ink-soft">
            That&apos;s what you&apos;d keep a year from those no-shows alone, before counting the customers who show up
            because they&apos;ve already paid.
          </p>
        </div>
      </div>
    </div>
  );
}
