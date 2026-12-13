/**
 * plan-pages.ts
 *
 * Copy for each plan's own pricing page (/pricing/<slug>). Price and feature
 * list come from pricingTiers, so the two never drift apart.
 *
 * @module src/libs/marketing/plan-pages
 * @since 1.0.0
 */

import { pricingTiers, type PricingTier } from "./content";

type PlanCopy = {
    /** The page title, without the site name. */
    title: string;
    /** Meta description. */
    description: string;
    headline: string;
    intro: string;
    fit: Array<{ title: string; body: string }>;
    faqs: Array<{ question: string; answer: string }>;
};

const copy: Record<PricingTier["slug"], PlanCopy> = {
    solo: {
        title: "Solo plan pricing",
        description: "Swathbook Solo is $29 a month for one person: booking link, deposits, card payments and route planning, plus 1.25% of customer payments. 7-day free trial.",
        headline: "Solo: run your whole day from one link.",
        intro: "For the owner who does the work, answers the texts and drives the truck. Customers book and pay a deposit online, and your day comes out in driving order.",
        fit: [
            { title: "It's just you", body: "One seat, for the person who owns and runs the business." },
            { title: "You're tired of back-and-forth", body: "Customers pick a service and an open time from your booking link instead of texting to ask." },
            { title: "You want to be paid for showing up", body: "Take a deposit at booking and collect the balance by card when the job is done." },
        ],
        faqs: [
            { question: "Can I add a helper on Solo?", answer: "Solo has one seat. When someone joins you, switch to Crew from your billing page; your customers, services and history stay where they are." },
            { question: "Is there a limit on bookings or services?", answer: "No. Solo includes unlimited services and bookings." },
        ],
    },
    crew: {
        title: "Crew plan pricing",
        description: "Swathbook Crew is $79 a month for a team of up to 5: routes for every driver, job assignment and priority support, plus 1.25% of payments. 7-day free trial.",
        headline: "Crew: everyone knows where to be next.",
        intro: "For teams of up to five, including you. Assign jobs, plan a route for each driver and keep the whole day in one schedule.",
        fit: [
            { title: "You're no longer alone", body: "Up to five team members, counting the owner, each with their own sign-in." },
            { title: "More than one truck goes out", body: "Every driver gets a route planned for their own jobs." },
            { title: "You're the dispatcher", body: "Assign each job to a crew member instead of relaying addresses by text." },
        ],
        faqs: [
            { question: "Do I pay per team member?", answer: "No. Crew is one monthly price for up to five people, including you." },
            { question: "What if my team grows past five?", answer: "Talk to us about Fleet, which has unlimited drivers." },
        ],
    },
    fleet: {
        title: "Fleet plan pricing",
        description: "Swathbook Fleet is for multi-crew operations and franchises: unlimited drivers, multiple locations and onboarding help. Priced by agreement; talk to us.",
        headline: "Fleet: built around how your operation runs.",
        intro: "For multi-crew operations and franchises. Tell us how many drivers and locations you have and we'll put together a price.",
        fit: [
            { title: "More than five people", body: "Unlimited drivers, so you don't have to choose who gets a sign-in." },
            { title: "More than one location", body: "Run multiple locations under one agreement." },
            { title: "You're moving from something else", body: "We help with onboarding and importing your data, with a dedicated account manager." },
        ],
        faqs: [
            { question: "How much does Fleet cost?", answer: "Fleet is priced by agreement, based on your operation. Send us a note and we'll talk it through." },
            { question: "Does the payment fee still apply?", answer: "Yes. Every plan pays 1.25% of the deposits and balances customers pay through your booking page. Tips and cash jobs carry no fee." },
        ],
    },
};

export const planPages = pricingTiers.map((tier) => ({ ...tier, ...copy[tier.slug] }));

export function findPlanPage(slug: string) {
    return planPages.find((plan) => plan.slug === slug) ?? null;
}
