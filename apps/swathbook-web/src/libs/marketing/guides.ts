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
    {
        slug: "how-to-price-service-jobs",
        title: "How to Price Service Jobs: A Simple Formula",
        headline: "How to price service jobs so every stop makes money",
        description:
            "A simple way to price field service work: know your hourly cost, count the drive, pick flat, hourly or per-square-foot pricing, and set a minimum that pays.",
        photo: "workVan",
        published: "2026-12-18",
        updated: "2026-12-18",
        minutes: 7,
        keyTakeaways: [
            "Start from what an hour of your day costs, including the hours nobody pays you for.",
            "Charge for the drive and setup, either in the price or with a minimum.",
            "Publish prices where you can. Customers who can see a price can book without calling.",
        ],
        sections: [
            {
                heading: "Find your real hourly cost",
                paragraphs: [
                    "Add up a month of costs: insurance, fuel, supplies, equipment, phone, software, and the pay you need to take home. Divide by the hours you spend on paid jobs, not the hours you work. Driving, quoting and cleaning up are real hours, but no one is billed for them.",
                    "Say your month costs $6,000 including your own pay, and you finish 100 hours of paid work. An hour on a job has to bring in $60 before you've made any profit. That's an example, so run it with your own numbers.",
                ],
            },
            {
                heading: "Price the whole stop, not just the work",
                paragraphs: [
                    "A 30-minute job with 25 minutes of driving and 10 minutes of setup is more than an hour of your day. If you price it as half an hour, your small jobs are quietly paid for by your big ones.",
                ],
                list: [
                    "Set a minimum charge that covers a typical drive plus setup.",
                    "Offer a better price to customers near jobs you already have, because that stop really is cheaper.",
                    "Charge more, or say no, past the edge of your service area.",
                ],
            },
            {
                heading: "Pick the pricing style that fits the job",
                paragraphs: [
                    "Flat prices work when jobs are alike: a standard clean, a full groom, a driveway. Customers like them because there are no surprises, and you get rewarded for being quick.",
                    "Per-square-foot pricing fits work that grows with area, like mowing, pressure washing and sealing. Use a rate plus a minimum. Hourly pricing is best kept for jobs you can't predict, with an estimate so the customer knows what to expect.",
                ],
            },
            {
                heading: "Check the price against the fees",
                paragraphs: [
                    "Card processing and software fees come out of every payment. Work out what you keep from your three most common jobs after fees and supplies. If one of them doesn't clear your hourly cost, raise it or drop it.",
                ],
            },
            {
                heading: "Raise prices without losing people",
                paragraphs: [
                    "Costs go up every year, so prices should too. Give regulars a few weeks of notice, say the new price plainly and skip the long apology. Use the new price for new customers right away: they never knew the old one.",
                ],
            },
        ],
        cta: {
            title: "Put your prices on a page that books",
            body: "Swathbook shows what you keep from each service after fees, and lets customers book at your price.",
        },
    },
    {
        slug: "service-cancellation-policy-template",
        title: "Cancellation Policy Template for Service Pros",
        headline: "A cancellation policy template for service businesses",
        description:
            "Copy a short cancellation policy for your service business, with versions for deposits, recurring visits and weather, plus tips on enforcing it kindly.",
        photo: "businessOwnerPhone",
        published: "2026-12-18",
        updated: "2026-12-18",
        minutes: 5,
        keyTakeaways: [
            "One or two plain sentences beat a page of terms nobody reads.",
            "Say how much notice you need and what happens to the deposit.",
            "Show it before the customer pays, not after they cancel.",
        ],
        sections: [
            {
                heading: "The short version you can copy",
                paragraphs: [
                    "\"Need to change your appointment? Let us know at least 24 hours ahead and we'll move it or refund your deposit. With less notice, the deposit covers the time we held for you.\"",
                    "That's enough for most businesses. It gives the notice period, the good outcome and the other one. Change 24 hours to whatever it really takes you to refill a slot.",
                ],
            },
            {
                heading: "Versions for other situations",
                paragraphs: ["Add only the lines that apply to you:"],
                list: [
                    "Big jobs: \"We order materials when you book, so deposits on installs aren't refundable once they're ordered.\"",
                    "Recurring visits: \"Skip a visit any time with 48 hours' notice.\"",
                    "Nobody home: \"If we arrive and can't get in, the visit counts as a late cancellation.\"",
                    "Weather: \"If we have to move you because of the weather, there's never a charge.\"",
                ],
            },
            {
                heading: "Choose your notice period",
                paragraphs: [
                    "Think about how quickly you could fill the gap. If you have a waiting list, 24 hours may be plenty. If you block out a whole day for one customer, two or three days is fair. A longer period than you need only annoys good customers.",
                ],
            },
            {
                heading: "Put it where people decide",
                paragraphs: [
                    "The policy belongs beside the deposit on your booking page and again in the confirmation. A customer who saw it before paying rarely argues about it later, and it helps you if they dispute the charge with their bank.",
                ],
            },
            {
                heading: "Enforce it like a person",
                paragraphs: [
                    "Waive it the first time a good customer has a real emergency, and tell them you're doing it. Keep to it when someone makes a habit of cancelling. Rules for deposits and refunds vary from place to place, so check what applies where you work before you lean on a strict policy.",
                ],
            },
        ],
        cta: {
            title: "Let your booking page keep the policy",
            body: "Set your notice period and deposit rule once, and Swathbook applies it to every booking.",
        },
    },
    {
        slug: "rainy-day-schedule-plan",
        title: "Rain Day Plan for Outdoor Service Businesses",
        headline: "How to handle rain days without losing the week",
        description:
            "A rain plan for lawn care, pressure washing and other outdoor crews: when to call it, how to move jobs, what to text customers and how to protect income.",
        photo: "landscaping",
        published: "2026-12-18",
        updated: "2026-12-18",
        minutes: 6,
        keyTakeaways: [
            "Decide ahead of time what chance of rain makes you move a day, and who makes the call.",
            "Keep some open time each week so a lost day has somewhere to go.",
            "Tell customers early, with the new time already in the message.",
        ],
        sections: [
            {
                heading: "Set a rule before the clouds show up",
                paragraphs: [
                    "Arguing with the forecast at 6 a.m. wastes the morning. Pick a threshold, such as a 60% chance of rain during work hours, and a time you'll decide by, such as 6 p.m. the night before. Your crew knows what to expect and customers get notice.",
                    "Lower the threshold for work that rain ruins, like staining or sealing. Raise it for work that only gets uncomfortable.",
                ],
            },
            {
                heading: "Leave room to recover",
                paragraphs: [
                    "If every day is full, a rained-out Tuesday pushes the whole week. Keep a half day open late in the week during your wet season. When it stays dry, fill it with one-off jobs from customers who want something soon.",
                ],
            },
            {
                heading: "Move the day as a block",
                paragraphs: [
                    "Try to move the whole route together instead of scattering jobs into gaps. The stops were near each other for a reason, and a block keeps that drive time low.",
                ],
                list: [
                    "Move jobs with deadlines first, like a party on Saturday.",
                    "Keep indoor jobs where they are.",
                    "Check crew hours on the new day before you promise times.",
                ],
            },
            {
                heading: "Send one clear message",
                paragraphs: [
                    "\"Hi Dana, rain is likely tomorrow, so we've moved your mow to Thursday at 10 a.m. If that doesn't work, reply and we'll find another time.\" The customer has the reason, the new time and a way out. Most will simply say thanks.",
                ],
            },
            {
                heading: "Use the wet hours",
                paragraphs: [
                    "Keep a list for rain days: sharpen blades, service the truck, send overdue invoices, ask last week's customers for a review, call back old quotes. An hour of that often pays better than a damp job done badly.",
                ],
            },
        ],
        cta: {
            title: "Move a rained-out day in a couple of taps",
            body: "Swathbook warns you about wet days, finds new times and emails every customer for you.",
        },
    },
];

export function findGuide(slug: string) {
    return guides.find((guide) => guide.slug === slug) ?? null;
}
