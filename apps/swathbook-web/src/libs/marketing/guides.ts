/**
 * guides.ts
 *
 * Long-form guides for owners of field service businesses. They answer the
 * questions owners search for (no-shows, routes, getting found on Google) and
 * stand on their own, then point to the part of Swathbook that helps.
 *
 * @module src/libs/marketing/guides
 * @since 1.0.0
 */

import type { PhotoKey } from "./photos";

export type GuideSection = {
    heading: string;
    paragraphs: string[];
    /** Optional checklist after the paragraphs. */
    list?: string[];
};

export type Guide = {
    slug: string;
    /** <title> before " · Swathbook". */
    title: string;
    /** The page's h1; can be longer than the title. */
    headline: string;
    /** Meta description and card summary, 120 to 160 characters. */
    description: string;
    photo: PhotoKey;
    /** ISO dates for Article structured data. */
    published: string;
    updated: string;
    minutes: number;
    /** Short answer shown up top, for skimmers and featured snippets. */
    keyTakeaways: string[];
    sections: GuideSection[];
    /** Where the guide's closing call to action points. */
    cta: { title: string; body: string };
};

export const guides: Guide[] = [
    {
        slug: "stop-no-shows-with-deposits",
        title: "How to Stop No-Shows with Booking Deposits",
        headline: "How to stop no-shows: a deposit playbook for service businesses",
        description:
            "Why customers no-show, how much to charge as a deposit for each kind of job, what your cancellation policy should say, and how to ask without losing bookings.",
        photo: "businessOwnerPhone",
        published: "2026-12-03",
        updated: "2026-12-03",
        minutes: 6,
        keyTakeaways: [
            "A deposit turns a maybe into a commitment, because the customer has already paid something.",
            "Match the deposit to what a no-show costs you: none or small for short jobs, 25 to 50% for long or material-heavy ones.",
            "Write the cancellation rule next to the deposit, in one sentence, before the customer pays.",
        ],
        sections: [
            {
                heading: "Why customers don't show up",
                paragraphs: [
                    "Most no-shows aren't malicious. A booking made by phone or text costs the customer nothing, so it's easy to forget, double-book with a cheaper quote, or decide the job can wait.",
                    "The fix isn't chasing people harder. It's making the booking mean something at the moment it's made.",
                ],
            },
            {
                heading: "What a no-show really costs",
                paragraphs: [
                    "Add up the job price, the drive there and back, and the slot you can no longer sell. A two-hour detail at $180 with 40 minutes of driving can easily cost you $200 or more once fuel and the lost slot are counted.",
                    "Run your own numbers with our no-show calculator. Most owners are surprised by the yearly total.",
                ],
            },
            {
                heading: "How much deposit to ask for",
                paragraphs: ["Tie the deposit to the risk, not to a single number for everything."],
                list: [
                    "Short, cheap or recurring visits (a weekly mow, a nail trim): no deposit, or a small flat amount.",
                    "Standard jobs of one to three hours: 20 to 25%.",
                    "Long or material-heavy jobs (ceramic coatings, installs, deep cleans): 30 to 50%.",
                    "Diagnosis visits and inspections: the full call-out fee, paid when booked.",
                ],
            },
            {
                heading: "Write a cancellation policy people can read",
                paragraphs: [
                    "Put it in one sentence next to the price. For example: \"Cancel or reschedule up to 24 hours before for a full refund of your deposit.\"",
                    "Decide in advance what happens inside that window. Keeping the deposit is fair when you can't refill the slot; a free reschedule is a good gesture for weather or emergencies.",
                ],
            },
            {
                heading: "Ask without scaring customers off",
                paragraphs: [
                    "Customers accept deposits when the price is clear and paying is easy. A booking page that shows the service, the price, the deposit and an open time in one place does most of the persuading for you.",
                    "Send a confirmation right away and a reminder the day before. A customer who has paid and been reminded rarely forgets.",
                ],
            },
        ],
        cta: {
            title: "Take deposits on every booking",
            body: "Set a deposit per service, write your cancellation rule once, and get paid straight to your bank account.",
        },
    },
    {
        slug: "plan-a-service-route",
        title: "How to Plan a Service Route That Saves Time",
        headline: "How to plan a service route that saves an hour a day",
        description:
            "A practical guide to route planning for mobile service businesses: cluster jobs by area, respect time windows, re-plan when jobs move and price for drive time.",
        photo: "workVan",
        published: "2026-12-03",
        updated: "2026-12-03",
        minutes: 7,
        keyTakeaways: [
            "Fix the order of the day before you fix the speed: backtracking is the biggest waste on most routes.",
            "Group work by area on purpose, and give customers a reason to book on the days you're already nearby.",
            "Re-plan the moment a job moves, instead of patching the old order.",
        ],
        sections: [
            {
                heading: "Start with where the work is",
                paragraphs: [
                    "Put a week of jobs on a map. Most businesses find two or three natural clusters and a handful of outliers that cost far more in driving than they earn.",
                    "Decide which areas you serve on which days. Even a loose rule like \"north side Tuesdays\" cuts the zig-zag.",
                ],
            },
            {
                heading: "Respect time windows without letting them run the day",
                paragraphs: [
                    "Some customers really need a morning slot. Most don't. Offer arrival windows instead of exact times, and keep tight windows for the jobs that need them.",
                    "A planner can then fit fixed-window jobs first and slot flexible ones around them in the shortest order.",
                ],
            },
            {
                heading: "Order the stops, then check the clock",
                paragraphs: ["A good daily route does four things:"],
                list: [
                    "Starts from where the truck actually leaves in the morning.",
                    "Visits each stop once, without crossing back over the same road.",
                    "Leaves room for each job's real duration, not the hopeful one.",
                    "Ends close to home or the yard, not at the far edge of the service area.",
                ],
            },
            {
                heading: "Re-plan when the day changes",
                paragraphs: [
                    "A cancellation, a rain delay or a job that runs long breaks the order you planned. Re-plan the rest of the day from where you are, rather than driving the old list.",
                ],
            },
            {
                heading: "Price for the drive",
                paragraphs: [
                    "Set a service radius and charge more, or decline, outside it. Then flip it around: a small discount for customers on a street you're already visiting fills your route with jobs that cost almost nothing to reach.",
                ],
            },
        ],
        cta: {
            title: "Plan your route in one tap",
            body: "Swathbook orders your booked stops by drive time and arrival windows, and prompts you to re-plan when a job moves.",
        },
    },
    {
        slug: "get-more-bookings-from-google",
        title: "Get More Bookings from Your Google Business Profile",
        headline: "How to turn your Google Business Profile into a booking machine",
        description:
            "Step-by-step: set up your Google Business Profile for a service-area business, add a booking link, collect reviews after every job and post work photos.",
        photo: "businessOwnerPhone",
        published: "2026-12-03",
        updated: "2026-12-03",
        minutes: 6,
        keyTakeaways: [
            "Set your business up as a service-area business and list the towns you actually drive to.",
            "Put a booking link where the Call button would go, so searchers can book without phoning.",
            "Ask for a review right after every job, while the customer is looking at the finished work.",
        ],
        sections: [
            {
                heading: "Set it up as a service-area business",
                paragraphs: [
                    "If you drive to customers, hide your home address and list the cities or ZIP codes you serve instead. Google shows service-area businesses in local results for those places.",
                    "Choose the most specific primary category you can, such as \"Lawn care service\" rather than \"Landscaper\" if mowing is most of your work.",
                ],
            },
            {
                heading: "Add a booking link",
                paragraphs: [
                    "Your profile can link to a website and, in many categories, an appointment URL. Point both at a page where people can see prices and book an open time.",
                    "Searchers who can book right away don't have to wait for a call back, so they don't keep shopping.",
                ],
            },
            {
                heading: "Collect reviews after every job",
                paragraphs: [
                    "The best moment to ask is the moment the job is done. Send a short message with photos of the work and a direct link to leave a review.",
                    "Answer every review, good or bad, in a sentence or two. Future customers read the replies too.",
                ],
            },
            {
                heading: "Post your work",
                paragraphs: ["Fresh photos tell Google and customers you're active. Keep it simple:"],
                list: [
                    "Before and after shots from real jobs, with the customer's permission.",
                    "Your truck or van, so people recognize you on their street.",
                    "Seasonal updates, like \"Booking fall cleanups now.\"",
                ],
            },
            {
                heading: "Keep the details consistent",
                paragraphs: [
                    "Use the same business name, phone number and service area on Google, your booking page and social profiles. Matching details help search engines trust that they're all the same business.",
                ],
            },
        ],
        cta: {
            title: "Get a booking link for your profile",
            body: "Your Swathbook page shows services, prices and open times, and job reports nudge every customer to leave a review.",
        },
    },
];

export function findGuide(slug: string) {
    return guides.find((guide) => guide.slug === slug) ?? null;
}
