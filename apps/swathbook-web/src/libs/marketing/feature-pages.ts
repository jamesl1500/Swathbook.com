/**
 * feature-pages.ts
 *
 * Copy for each feature's own page (/features/<slug>): the job an owner is
 * trying to get done, how it works step by step, and the details that decide
 * it. /features gives the overview; these answer one search each.
 *
 * Only claim what the product does today. The numbers here (hold times,
 * limits, ranges) come from the app's settings, so check them when those move.
 *
 * @module src/libs/marketing/feature-pages
 * @since 1.0.0
 */

import { DEPOSIT_HOLD_MINUTES } from "@/libs/booking-policy";
import { MAX_JOB_PHOTOS } from "@/libs/supabase/storage";
import type { PhotoKey } from "./photos";

export type FeaturePage = {
    /** URL segment. The five standout features reuse their ids from content.ts. */
    slug: string;
    /** Short name for links and breadcrumbs. */
    name: string;
    /** <title> before " · Swathbook". Lead with the search phrase. */
    title: string;
    /** Meta description, 120 to 160 characters. */
    description: string;
    headline: string;
    intro: string;
    /** One of the four illustrated pillars (PillarVisual), else a photo. */
    visual: { kicker: "Your link" | "Deposits" | "Payments" | "Smart routing" } | { photo: PhotoKey };
    steps: Array<{ title: string; body: string }>;
    details: Array<{ title: string; body: string }>;
    faqs: Array<{ question: string; answer: string }>;
    /** Trades that lean on it most, by id from trade-pages.ts. */
    trades: string[];
    /** Guides worth reading next, by slug. */
    guides: string[];
};

export const featurePages: FeaturePage[] = [
    {
        slug: "online-booking",
        name: "Online booking",
        title: "Online Booking Page for Service Businesses",
        description:
            "Give customers one link with your services, prices and real open times. They book in about a minute, no account needed. Try Swathbook free for 7 days.",
        headline: "A booking page that answers the phone for you",
        intro: "Customers see what you do, what it costs and when you're free, then book it themselves. You find out when the job's already on your calendar.",
        visual: { kicker: "Your link" },
        steps: [
            { title: "Pick your trade", body: "You start from a menu of services with prices and times filled in. Change anything." },
            { title: "Set your hours", body: "Add working days, time off and the gap you need between jobs. Customers only see times that fit." },
            { title: "Share the link", body: "Put it in your texts, your Google profile and your Instagram bio, or print the QR code for the truck." },
        ],
        details: [
            { title: "You decide who gets in", body: "Confirm bookings automatically, or review each request and accept it with one tap." },
            { title: "Ask what you need to know", body: "Add your own questions to a service, like vehicle size or number of bedrooms, and get the answers with the booking." },
            { title: "Customers manage themselves", body: "They can move a visit to another open time or ask to cancel from their own booking page, within the notice you set." },
        ],
        faqs: [
            { question: "Do customers need to download an app or make an account?", answer: "No. The link opens in any browser. They pick a service, enter the address, choose a time and they're done." },
            { question: "Can I stop last-minute bookings?", answer: "Yes. Set a minimum notice, how far ahead customers can book and how much time to leave between jobs." },
            { question: "Can a customer book more than one service?", answer: "Yes. They can pick several at once, and the time slot covers the full length of all of them." },
        ],
        trades: ["house-cleaning", "mobile-detailing", "mobile-pet-grooming", "handyman"],
        guides: ["get-more-bookings-from-google", "how-to-price-service-jobs"],
    },
    {
        slug: "booking-deposits",
        name: "Booking deposits",
        title: "Booking Deposit Software to Stop No-Shows",
        description:
            "Take a deposit when customers book, as a percentage or flat fee per service. Unpaid holds release on their own. Start a free 7-day Swathbook trial today.",
        headline: "Customers who've paid something show up",
        intro: "Ask for a deposit at booking, set per service, with your cancellation rule next to it. If someone cancels late, your morning isn't a total loss.",
        visual: { kicker: "Deposits" },
        steps: [
            { title: "Connect your bank", body: "Set up payouts with Stripe from your dashboard. It takes about five minutes." },
            { title: "Set a deposit per service", body: "A percentage, a flat fee or nothing. A quick wash and an all-day install don't need the same rule." },
            { title: "Get paid at booking", body: "Customers pay by card to confirm their time, and the deposit comes off their final bill." },
        ],
        details: [
            { title: "No limbo bookings", body: `A time is held for ${DEPOSIT_HOLD_MINUTES} minutes while the customer pays. If they don't, it opens up again and they get an email to pick a new one.` },
            { title: "Your refund rule", body: "Refund always, never, or only when they cancel with enough notice. You can still make an exception on any job." },
            { title: "Fees in plain sight", body: "Each service shows what you keep after Swathbook's 1.25% and card processing, before you publish the price." },
        ],
        faqs: [
            { question: "How much deposit should I ask for?", answer: "Match it to what a no-show costs you. Many owners ask for nothing on short visits, 20 to 30% on longer ones, and up to half when they buy materials." },
            { question: "What happens to the deposit if a customer cancels?", answer: "You set the policy. It can be refundable, non-refundable, or refundable only up to a number of hours before the visit." },
            { question: "Do I get the Swathbook fee back if I refund?", answer: "Yes. When you refund a deposit, Swathbook's 1.25% on it is returned too." },
        ],
        trades: ["mobile-detailing", "plumbing", "house-cleaning", "painting"],
        guides: ["stop-no-shows-with-deposits", "service-cancellation-policy-template"],
    },
    {
        slug: "card-payments",
        name: "Card payments",
        title: "Take Card Payments for Field Service Jobs",
        description:
            "Finish the job, share the payment link and get paid by card before you leave. Deposits are already subtracted, and tips carry no Swathbook fee. Try it free.",
        headline: "Get paid in the driveway, not next month",
        intro: "When the work's done, customers pay what's left from their phone. The deposit is already off the bill, the receipt sends itself and you can see who still owes you.",
        visual: { kicker: "Payments" },
        steps: [
            { title: "Finish the job", body: "Mark it complete from your phone. The balance is worked out for you." },
            { title: "Send the link", body: "Customers open their booking page and pay by card. No terminal, no typing card numbers." },
            { title: "Money goes to your bank", body: "Payments go through Stripe straight to your account, usually in about two business days after your first payout." },
        ],
        details: [
            { title: "Tips go to you", body: "Customers can add a tip from their job report. Swathbook takes no fee on it." },
            { title: "Refunds in a tap", body: "Refund a payment from the job page. It's recorded with the job, and Swathbook's fee on it comes back." },
            { title: "Know who owes what", body: "Every job shows what's been paid and what's left, so nothing gets forgotten in a notebook." },
        ],
        faqs: [
            { question: "What does it cost to take a card payment?", answer: "Swathbook takes 1.25% of deposits and balances paid through your booking page, and Stripe charges its standard card processing fee. Tips and cash jobs carry no Swathbook fee." },
            { question: "Can customers still pay cash?", answer: "Yes. Online payment is there when you want it, and jobs paid in cash carry no fee." },
            { question: "How fast do I get the money?", answer: "Your first payout can take 7 to 14 days while Stripe sets up your account. After that it usually lands in about 2 business days." },
        ],
        trades: ["handyman", "pressure-washing", "landscaping", "snow-removal"],
        guides: ["stop-no-shows-with-deposits", "how-to-price-service-jobs"],
    },
    {
        slug: "route-planning",
        name: "Route planning",
        title: "Route Planning Software for Service Crews",
        description:
            "Put the day's jobs in the order that cuts the driving, keep every arrival window and start navigation in one tap. Routes for one truck or a crew. Try it free.",
        headline: "Stop crossing town twice",
        intro: "Open your day, tap Plan route, and your stops line up in the order that wastes the least road while still getting to each customer when you said you would.",
        visual: { kicker: "Smart routing" },
        steps: [
            { title: "Jobs come in with addresses", body: "Every booking already has its address, length and time, so there's nothing to copy into a map." },
            { title: "Tap Plan route", body: "Swathbook compares the drive between every stop and orders them around your customers' arrival windows." },
            { title: "Start navigation", body: "Open the whole route in Google Maps on your phone and go." },
        ],
        details: [
            { title: "A route for every driver", body: "On the Crew plan, each person gets a route for the jobs assigned to them, up to 5 drivers." },
            { title: "Windows you control", body: "Choose how far a planned arrival may move from the booked time. Tighter windows keep promises, wider ones save miles." },
            { title: "Re-plan in a tap", body: "When a job is added, moved or cancelled, plan again and the order updates." },
        ],
        faqs: [
            { question: "Does the route change the time I told the customer?", answer: "Stops only move within the arrival window you set. If you promise exact times, set the window to match." },
            { question: "Can I plan routes for more than one truck?", answer: "Yes. The Crew plan covers up to 5 drivers, and Fleet has no limit. Assign the jobs, then plan each person's day." },
            { question: "Can I plan tomorrow's route tonight?", answer: "Yes. Pick any day and plan it as soon as the jobs are on it." },
        ],
        trades: ["lawn-care", "pool-service", "pest-control", "snow-removal"],
        guides: ["plan-a-service-route", "how-to-price-service-jobs"],
    },
    {
        slug: "satellite-quotes",
        name: "Satellite quotes",
        title: "Instant Lawn & Driveway Quotes by Satellite",
        description:
            "Customers outline their lawn, driveway or roof on a satellite photo and see your price per square foot before they book. No estimate drive. Try it free.",
        headline: "Quote the yard without driving to it",
        intro: "Set a rate per 1,000 square feet. Customers trace the area on a satellite photo of their own property, see the price and book, all in one visit to your page.",
        visual: { photo: "lawnMowing" },
        steps: [
            { title: "Set your rate", body: "Price a service per 1,000 sq ft, with a minimum so small jobs still pay." },
            { title: "Customers trace it", body: "They enter their address and tap around the lawn, driveway or roof on the photo." },
            { title: "They see the price and book", body: "The total and any deposit show right away, and the outline arrives with the job." },
        ],
        details: [
            { title: "Time that scales too", body: "Set minutes per 1,000 sq ft and a bigger yard blocks out a longer slot." },
            { title: "More than one area", body: "Front and back yards can be outlined separately and priced together." },
            { title: "A way out for anyone", body: "Customers who know their size can type it in, or skip measuring and have you price it on site." },
        ],
        faqs: [
            { question: "What can customers measure?", answer: "Anything you price by area that shows up from above: lawns, driveways, patios, roofs, beds and parking lots." },
            { question: "What if the customer draws it wrong?", answer: "You see their outline and the size on the job page, so you can check it before you go and sort out the price if it's off." },
            { question: "Do I have to price everything by area?", answer: "No. It's per service. Area-priced, fixed-price and quote-only services can sit on the same page." },
        ],
        trades: ["lawn-care", "pressure-washing", "leaf-cleanup", "landscaping"],
        guides: ["how-to-price-service-jobs", "plan-a-service-route"],
    },
    {
        slug: "neighbor-pricing",
        name: "Neighbor pricing",
        title: "Neighbor Discounts That Fill Your Route",
        description:
            "Offer a discount on days you already have a job nearby. Customers fill the gaps in your route and you drive less between stops. Free 7-day Swathbook trial.",
        headline: "Fill the street you're already on",
        intro: "When someone books near a job you already have, Swathbook offers them that day at your discount. They save a little, and you skip a drive.",
        visual: { photo: "workVan" },
        steps: [
            { title: "Choose the discount", body: "Pick a percentage and how close counts as a neighbor, from a tenth of a mile to 3 miles." },
            { title: "Customers see the good days", body: "While picking a time, days you're already nearby are marked with the savings." },
            { title: "Your stops bunch up", body: "More jobs land on the same street on the same day, so the route gets shorter." },
        ],
        details: [
            { title: "Customers stay private", body: "Nobody sees who else booked or where. The page only says you're working nearby that day." },
            { title: "Applied for you", body: "The discount shows in the price before booking and on the job afterward. No codes to hand out." },
            { title: "Off until you want it", body: "Turn it on in a slow month or leave it running. Change the percentage any time." },
        ],
        faqs: [
            { question: "How much should I offer?", answer: "Less than the drive costs you. If a cross-town stop takes 30 minutes and some fuel, a 5 to 10% discount on a neighbor usually leaves you ahead." },
            { question: "Does every customer get the discount?", answer: "Only people who pick a day you already have a job within the distance you set." },
            { question: "Can one customer get it twice by booking again?", answer: "A job at the same address doesn't count as a neighbor, so booking again at home won't trigger it." },
        ],
        trades: ["lawn-care", "mobile-detailing", "pressure-washing", "pool-service"],
        guides: ["plan-a-service-route", "how-to-price-service-jobs"],
    },
    {
        slug: "job-reports",
        name: "Job reports",
        title: "Before & After Job Reports for Customers",
        description:
            "Send customers a branded report with before and after photos, your note, a pay link, a tip button and a review nudge after every job. Try Swathbook free.",
        headline: "Show the work, then let it sell the next job",
        intro: "Snap a few photos, finish the job, and your customer gets a report that shows the difference, takes the balance and points happy people to your Google reviews.",
        visual: { photo: "pressureWashing" },
        steps: [
            { title: "Add photos on site", body: `Take before and after shots from your phone, up to ${MAX_JOB_PHOTOS} per job, and add a note.` },
            { title: "Mark it complete", body: "The report is emailed to the customer about 20 minutes later, so there's time to add a last photo." },
            { title: "Get paid, tipped and reviewed", body: "One page holds the photos, the balance, a tip button and your Google review link." },
        ],
        details: [
            { title: "A slider people play with", body: "The first before and after pair becomes a drag-to-compare photo." },
            { title: "Crew can do it", body: "Anyone assigned to the job can add photos and notes, so you don't have to chase them later." },
            { title: "History for next time", body: "Photos and notes stay with the job, which helps when a customer asks what was done last spring." },
        ],
        faqs: [
            { question: "Do I need photos on every job?", answer: "No. The report still shows the work, the note and the balance. Photos just make it worth sharing." },
            { question: "Who can see the report?", answer: "Anyone with the customer's private link. Photo links expire and the page stays out of search engines." },
            { question: "Where does the review button go?", answer: "To the Google review link you add in your settings, so the customer lands right on your review form." },
        ],
        trades: ["pressure-washing", "house-cleaning", "landscaping", "painting"],
        guides: ["get-more-bookings-from-google", "stop-no-shows-with-deposits"],
    },
    {
        slug: "rain-days",
        name: "Rain-day rescheduling",
        title: "Rain Day Rescheduling for Outdoor Crews",
        description:
            "See wet days coming and move a whole day of outdoor jobs in a couple of taps. Swathbook finds new times and emails every customer. Free for 7 days.",
        headline: "Move the whole rainy day before breakfast",
        intro: "Swathbook watches the forecast for your area and warns you when rain is likely on a day with outdoor work. Pick a new day, check the plan, and every customer hears about it.",
        visual: { photo: "landscaping" },
        steps: [
            { title: "Get the warning", body: "Your dashboard flags days at or above the chance of rain you choose." },
            { title: "Pick where jobs go", body: "Choose the new day and see each job's new time before anything changes." },
            { title: "Confirm once", body: "The jobs move together and each customer gets an email with their new time." },
        ],
        details: [
            { title: "Indoor work stays put", body: "Mark which services depend on the weather. Only those jobs move." },
            { title: "Leave one out", body: "Skip any job you want to handle yourself, and move the rest." },
            { title: "No double-booking", body: "New times fit around the jobs, hours and people already on that day." },
        ],
        faqs: [
            { question: "Does it move jobs without asking me?", answer: "No. It warns you and proposes a plan. Nothing changes until you confirm." },
            { question: "What if there isn't room on the new day?", answer: "Jobs that don't fit are listed so you can pick another day for them." },
            { question: "Can I change how much rain counts?", answer: "Yes. Set the chance of rain that makes a day a rain day, anywhere from 30% to 100%." },
        ],
        trades: ["lawn-care", "pressure-washing", "landscaping", "painting"],
        guides: ["rainy-day-schedule-plan", "plan-a-service-route"],
    },
    {
        slug: "property-notes",
        name: "Property notes",
        title: "Property Notes & Site Maps for Field Crews",
        description:
            "Keep gate codes, pets and a pinned map of hazards and spigots with the address, so whoever shows up knows the property. Try Swathbook free for 7 days.",
        headline: "Every crew member arrives knowing the yard",
        intro: "Gate codes, the dog's name, where the spigot is and the flower bed to stay off. Save it once with the address and it's there for every visit.",
        visual: { photo: "fence" },
        steps: [
            { title: "Write it down once", body: "Add the gate code, pets and access notes to the property." },
            { title: "Pin the map", body: "Mark gates, pets, hazards, spigots, outlets and parking on a satellite photo, and shade areas to avoid." },
            { title: "It shows on the job", body: "Whoever is assigned sees it on their phone with the address and directions." },
        ],
        details: [
            { title: "Crew keep it current", body: "Anyone on the team can update the notes on site, so the next visit starts with what you learned on this one." },
            { title: "Tied to the address", body: "Customers with two properties get separate notes for each." },
            { title: "No more text archaeology", body: "Nobody has to scroll back six months or call you from the driveway for a code." },
        ],
        faqs: [
            { question: "Can customers see these notes?", answer: "No. Property notes are for your team." },
            { question: "What can I pin on the map?", answer: "Gates, pets, hazards, spigots, outlets, parking and general notes, plus areas marked careful or keep off." },
            { question: "Does it work for indoor jobs?", answer: "Yes. Cleaners and plumbers use the written notes for entry instructions, alarm details and pets." },
        ],
        trades: ["fencing", "house-cleaning", "pest-control", "landscaping"],
        guides: ["plan-a-service-route", "rainy-day-schedule-plan"],
    },
];

export function findFeaturePage(slug: string | undefined): FeaturePage | null {
    return featurePages.find((page) => page.slug === slug) ?? null;
}

/** The feature page behind each of the four pillars on the home and features pages. */
export const pillarFeature: Record<string, string> = {
    "Your link": "online-booking",
    Deposits: "booking-deposits",
    Payments: "card-payments",
    "Smart routing": "route-planning",
};
