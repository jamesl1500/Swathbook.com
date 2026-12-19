"use client";

import Form from "next/form";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { BookingCard } from "@/components/booking/booking-card";
import { buttonStyles } from "@/components/ui/button";
import { Field, Input, Select } from "@/components/ui/field";
import { findTrade, trades } from "@/libs/marketing/content";
import { routes } from "@/libs/routes";
import { slugify } from "@/libs/utils";
import { SignupSourceInput } from "./signup-link";
import { TrialPoints } from "./trial-points";

/**
 * Type a business name, pick a trade, and watch your own booking page appear.
 * Nothing is saved; continuing carries the name and trade into signup, and
 * setup starts with both filled in.
 */
export function PagePreviewBuilder() {
  const [name, setName] = useState("");
  const [tradeId, setTradeId] = useState("lawn-care");
  const trade = findTrade(tradeId) ?? trades[0];
  const slug = slugify(name);

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <Form action={routes.signup} className="space-y-5 rounded-[1.75rem] border border-line bg-card p-6 shadow-card sm:p-8">
        <SignupSourceInput placement="preview" />
        <Field label="What's your business called?" htmlFor="preview-name">
          <Input
            id="preview-name"
            name="business"
            value={name}
            onChange={(event) => setName(event.target.value)}
            maxLength={60}
            placeholder="Joe's Lawn & Garden"
            autoComplete="organization"
          />
        </Field>
        <Field label="What do you do?" htmlFor="preview-trade">
          <Select id="preview-trade" name="trade" value={tradeId} onChange={(event) => setTradeId(event.target.value)}>
            {trades.map((option) => (
              <option key={option.id} value={option.id}>
                {option.name}
              </option>
            ))}
          </Select>
        </Field>
        <button type="submit" className={buttonStyles({ variant: "accent", size: "lg", className: "w-full" })}>
          Make it mine, free for 7 days
          <ArrowRight className="size-4" aria-hidden="true" />
        </button>
        <TrialPoints className="justify-center text-ink-soft" items={["No credit card", "Change every price later"]} />
      </Form>

      <div role="group" aria-label="Preview of your booking page" data-testid="page-preview" className="map-grid-light rounded-[2rem] p-5 sm:p-10">
        <BookingCard
          businessName={name.trim() || "Your business"}
          tagline={trade.id === "other" ? undefined : trade.name}
          slug={slug}
          services={trade.sampleServices}
          className="mx-auto w-full max-w-sm"
        />
      </div>
    </div>
  );
}
