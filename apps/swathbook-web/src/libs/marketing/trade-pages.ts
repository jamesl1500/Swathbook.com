/**
 * trade-pages.ts
 *
 * Copy for the per-trade landing pages (/for/<trade>): what an owner in that
 * trade searches for, what goes wrong in their week, and how Swathbook fits.
 * Each page is written for its trade, never a template with the name swapped,
 * so none of them reads as thin or duplicate content to search engines.
 *
 * Only claim what the product does today (see content.ts and the features
 * page). Text reminders and self-rebooking recurring plans are on the roadmap.
 *
 * @module src/libs/marketing/trade-pages
 * @since 1.0.0
 */

import { findTrade, type Trade } from "./content";
import type { PhotoKey } from "./photos";

export type TradePageCopy = {
    /** Trade id from content.ts; also the URL segment. */
    id: string;
    /** <title> before " · Swathbook". Lead with the search phrase. */
    title: string;
    /** Meta description, 120 to 160 characters. */
    description: string;
    /** The plural owners call themselves, for headings: "lawn care pros". */
    audience: string;
    headline: string;
    intro: string;
    photo: PhotoKey;
    /** The week without Swathbook, in the trade's own words. */
    pains: Array<{ title: string; body: string }>;
    /** Features that matter most in this trade, with the reason why. */
    fit: Array<{ title: string; body: string; feature?: string }>;
    faqs: Array<{ question: string; answer: string }>;
    /** Guides worth reading next, by slug. */
    guides: string[];
};

const pages: TradePageCopy[] = [
    {
        id: "lawn-care",
        title: "Lawn Care Scheduling & Booking Software",
        description:
            "Lawn care software that books mowing jobs online, quotes from a satellite photo, takes deposits and plans your mowing route. Try Swathbook free for 7 days.",
        audience: "lawn care pros",
        headline: "Lawn care booking that quotes the yard before you see it",
        intro:
            "Customers outline their lawn on a satellite photo, see your price per square foot, pick an open day and book. You get a full route instead of a full voicemail box.",
        photo: "lawnMowing",
        pains: [
            { title: "Drive-by estimates eat your evenings", body: "Every new lead means a trip across town to eyeball a yard before you can name a price." },
            { title: "Your route zig-zags", body: "New customers land wherever they land, so Tuesday has you crossing the same highway four times." },
            { title: "Rain wrecks the week", body: "One wet day and you're texting thirty customers one at a time to shuffle everything." },
        ],
        fit: [
            { title: "Satellite quotes", body: "Price mowing per 1,000 sq ft with a minimum, and let customers measure their own lawn while they book.", feature: "satellite-quotes" },
            { title: "Neighbor pricing", body: "Offer a discount on days you're already on their street, so new cuts fill the gaps in your loop.", feature: "neighbor-pricing" },
            { title: "Rain-day rescheduling", body: "See wet days in the forecast, move every outdoor job in a couple of taps, and every customer gets an email.", feature: "rain-days" },
        ],
        faqs: [
            {
                question: "Can I charge lawn mowing by the square foot?",
                answer: "Yes. Set a rate per 1,000 sq ft and a minimum price. Customers trace their lawn on a satellite photo while booking and see the price before they pay any deposit.",
            },
            {
                question: "Do weekly mowing customers need a deposit?",
                answer: "That's your call, per service. Many lawn businesses skip the deposit on weekly cuts and ask for one on one-time cuts and overgrown-yard resets.",
            },
            {
                question: "What happens on a rainy mowing day?",
                answer: "Swathbook flags rain in your service area ahead of time. Pick the day, choose where the jobs should go, and customers get an email with their new time.",
            },
        ],
        guides: ["stop-no-shows-with-deposits", "plan-a-service-route", "how-to-price-service-jobs", "rainy-day-schedule-plan"],
    },
    {
        id: "house-cleaning",
        title: "House Cleaning Booking Software with Deposits",
        description:
            "Booking software for house cleaners: online scheduling, deposits for deep cleans and move-outs, card payments and notes on every home. Start a 7-day free trial.",
        audience: "cleaners",
        headline: "Fill your cleaning calendar without the back-and-forth texts",
        intro:
            "Clients pick a standard, deep or move-out clean, choose an open time and pay a deposit. Gate codes, pets and the spare-key spot are saved with the address for whoever shows up.",
        photo: "houseCleaning",
        pains: [
            { title: "Same-day cancellations", body: "A deep clean cancelled at 8 a.m. is a half day of pay gone, with no time left to fill it." },
            { title: "Scattered house notes", body: "Alarm codes and \"don't let the cat out\" live in old texts nobody can find on the doorstep." },
            { title: "Chasing payment", body: "You finish, you leave, and then you wait for the transfer that was promised \"tonight.\"" },
        ],
        fit: [
            { title: "Deposits on bigger cleans", body: "Ask 25 to 30% up front on deep cleans and move-outs, and decide what's refundable when someone cancels." },
            { title: "Property notes", body: "Entry instructions, pets and alarm details stay with the home, so every cleaner on your team walks in prepared.", feature: "property-notes" },
            { title: "Job reports", body: "Send before and after photos with a link to pay the balance and leave a tip, the moment you finish.", feature: "job-reports" },
        ],
        faqs: [
            {
                question: "Can clients book a move-out clean online?",
                answer: "Yes. List move-out cleans as their own service with a price, a time estimate and a deposit, and clients book them from your link like any other clean.",
            },
            {
                question: "Where do I keep entry codes and pet notes?",
                answer: "On the property. Notes and a pinned map stay with the address, so they show up for anyone on your team who's assigned the job.",
            },
            {
                question: "Can clients tip through Swathbook?",
                answer: "Yes. The job report has a tip button, and tips go to your business in full with no Swathbook fee.",
            },
        ],
        guides: ["stop-no-shows-with-deposits", "get-more-bookings-from-google", "how-to-price-service-jobs", "service-cancellation-policy-template"],
    },
    {
        id: "mobile-detailing",
        title: "Mobile Detailing Booking Software & App",
        description:
            "Mobile detailing software with a booking link, package pricing, deposits on ceramic coatings and route planning between driveways. 7-day free trial, no contract.",
        audience: "mobile detailers",
        headline: "Sell detailing packages from one link, then drive the shortest loop",
        intro:
            "Show your packages with clear prices, take a deposit on the big-ticket work, and line up the day's driveways in the order that burns the least gas.",
        photo: "carDetailing",
        pains: [
            { title: "\"How much for my SUV?\" all day", body: "Answering the same pricing question in DMs is a second job that doesn't pay." },
            { title: "No-shows on six-hour jobs", body: "A ceramic coating that ghosts you is a whole day of revenue gone." },
            { title: "Driveways all over the map", body: "Bookings come in random order, so you burn the morning between suburbs." },
        ],
        fit: [
            { title: "A menu that answers the question", body: "Packages, add-ons, durations and prices on a page customers can read before they ever message you." },
            { title: "Deposits that match the job", body: "Small or none on a wash, 50% on a coating. Set it per service and the money lands in your bank account." },
            { title: "Neighbor pricing", body: "Reward customers who book on a day you're already in their neighborhood.", feature: "neighbor-pricing" },
        ],
        faqs: [
            {
                question: "Can I take a deposit on ceramic coating only?",
                answer: "Yes. Deposits are set per service as a percentage or a flat amount, so a quick wash can have none and a coating can require half up front.",
            },
            {
                question: "Does it work if I detail out of a van?",
                answer: "That's who it's built for. Your service area, travel radius and day route are all based on driving to the customer.",
            },
            {
                question: "Can customers add extras like pet hair removal?",
                answer: "Customers can pick more than one service in a single booking, so add-ons can be their own priced services.",
            },
        ],
        guides: ["stop-no-shows-with-deposits", "plan-a-service-route", "how-to-price-service-jobs", "service-cancellation-policy-template"],
    },
    {
        id: "plumbing",
        title: "Plumbing Scheduling Software for Small Shops",
        description:
            "Plumbing scheduling software that books service calls online, collects the call-out fee up front and routes your day. Built for one-truck and small-crew shops.",
        audience: "plumbers",
        headline: "Get the service-call fee before you start the truck",
        intro:
            "Customers book a diagnosis visit online and pay the call-out fee when they book. If they cancel, you're covered. If they don't, it's already in the bank.",
        photo: "plumber",
        pains: [
            { title: "Driving to empty houses", body: "Nobody home, nobody answering, and an hour of your day is gone." },
            { title: "Phone tag while under a sink", body: "You can't answer with a wrench in your hand, and missed calls book someone else." },
            { title: "Paper tickets", body: "Job details, gate codes and what was replaced end up in a notebook in the truck." },
        ],
        fit: [
            { title: "Call-out fee at booking", body: "Set a 100% deposit on the service call so it's paid when the visit is booked." },
            { title: "A link that books while you work", body: "Customers see your real open times and pick one, so a missed call isn't a missed job." },
            { title: "Job notes and photos", body: "Record what you found and fixed with photos, so the next visit starts with history.", feature: "job-reports" },
        ],
        faqs: [
            {
                question: "Can I charge a service call fee when the customer books?",
                answer: "Yes. Make your diagnosis visit a service and set its deposit to 100%. The customer pays it to book, and it goes to your Stripe account.",
            },
            {
                question: "Can I quote larger jobs after the visit?",
                answer: "You can list services as priced by quote and add the follow-up job to your schedule from the dashboard. Built-in quotes that customers approve online are on the roadmap.",
            },
            {
                question: "Will it plan routes for a few trucks?",
                answer: "The Crew plan covers routes for up to 5 drivers, and you assign each job to a team member.",
            },
        ],
        guides: ["stop-no-shows-with-deposits", "get-more-bookings-from-google", "how-to-price-service-jobs", "service-cancellation-policy-template"],
    },
    {
        id: "pressure-washing",
        title: "Pressure Washing Booking & Quoting Software",
        description:
            "Pressure washing software that quotes driveways and decks from a satellite photo, books online, takes deposits and reschedules rain days in a couple of taps.",
        audience: "pressure washing pros",
        headline: "Quote driveways and decks from the satellite, book them in one visit",
        intro:
            "Customers trace their driveway, patio or roof on a satellite photo and see your price per square foot. They book an open slot, pay a deposit, and you show up once.",
        photo: "pressureWashing",
        pains: [
            { title: "Estimates that never close", body: "You measure, you quote, you never hear back, and the gas is already spent." },
            { title: "Weather roulette", body: "A storm rolls in and you're on the phone moving a whole day of house washes." },
            { title: "\"Before\" photos stuck on your phone", body: "The work sells itself, but the proof never reaches the customer or their neighbors." },
        ],
        fit: [
            { title: "Satellite quotes", body: "Price by area with a minimum, so customers quote themselves and you skip the estimate drive.", feature: "satellite-quotes" },
            { title: "Rain-day rescheduling", body: "Move every outdoor job off a wet day at once, with emails sent for you.", feature: "rain-days" },
            { title: "Before and after reports", body: "Send the photos with a pay link, a tip button and a review nudge.", feature: "job-reports" },
        ],
        faqs: [
            {
                question: "Can customers get a pressure washing price online?",
                answer: "Yes. For services priced by area, customers outline the surface on a satellite photo while booking and see the price right away.",
            },
            {
                question: "How do I handle bad weather?",
                answer: "Swathbook checks the forecast for your service area. Pick a wet day and move its outdoor jobs together, and every customer gets an email with the new time.",
            },
            {
                question: "Can I require a deposit for house washes?",
                answer: "Yes, per service. A common setup is no deposit on small jobs and 25% on full house washes.",
            },
        ],
        guides: ["plan-a-service-route", "get-more-bookings-from-google", "how-to-price-service-jobs", "rainy-day-schedule-plan"],
    },
    {
        id: "landscaping",
        title: "Landscaping Business Software for Booking & Deposits",
        description:
            "Landscaping software to book installs and cleanups online, collect deposits before you load the trailer, save property notes and route every crew.",
        audience: "landscapers",
        headline: "Book the install and collect the deposit before you load the trailer",
        intro:
            "Mulch, trimming and seasonal cleanups go on one booking page. Deposits cover materials up front, and every crew gets the property notes before they pull up.",
        photo: "landscaping",
        pains: [
            { title: "Materials bought on faith", body: "You buy mulch and plants for a job that might not happen." },
            { title: "Crews arriving blind", body: "Where's the spigot? Which bed? Is the dog out? The questions start in the driveway." },
            { title: "A spring rush you can't answer", body: "Every lead in April wants a call back, and you're on a mower." },
        ],
        fit: [
            { title: "Deposits that cover materials", body: "Set a percentage or flat deposit per service so the materials are paid for before you buy them." },
            { title: "Property maps", body: "Pin spigots, sprinkler heads and hazards on the property so crews don't learn them the hard way.", feature: "property-notes" },
            { title: "Crew routing", body: "Assign jobs to team members and plan each driver's day in the best order." },
        ],
        faqs: [
            {
                question: "Can I mark sprinkler heads and hazards for my crew?",
                answer: "Yes. Each property has notes and a pinned map for things like spigots, sprinkler heads and hazards, visible to whoever is assigned the job.",
            },
            {
                question: "Can I charge a deposit for materials?",
                answer: "Yes. Set a percentage or flat deposit per service, and keep or refund it on cancellation by your own rules.",
            },
            {
                question: "Can more than one crew use it?",
                answer: "The Crew plan includes team invites, roles and routes for up to 5 drivers. Larger operations can talk to us about Fleet.",
            },
        ],
        guides: ["stop-no-shows-with-deposits", "plan-a-service-route", "how-to-price-service-jobs", "rainy-day-schedule-plan"],
    },
    {
        id: "pool-service",
        title: "Pool Service Scheduling & Route Software",
        description:
            "Pool service software that books weekly maintenance and green-to-clean jobs online, plans the tightest route and sends photo reports. 7-day free trial.",
        audience: "pool techs",
        headline: "More pools per day, less time between them",
        intro:
            "Weekly stops are planned into the tightest loop, recoveries take a deposit up front, and every visit can end with a photo report the homeowner actually sees.",
        photo: "poolCleaning",
        pains: [
            { title: "Traffic between stops", body: "A badly ordered day can cost you two or three pools' worth of driving." },
            { title: "Green pools that never pay", body: "A recovery takes chemicals and hours, and some owners vanish when the water turns blue." },
            { title: "\"Did anyone even come?\"", body: "Homeowners at work never see the clean pool, so they wonder what they pay for." },
        ],
        fit: [
            { title: "Smart routing", body: "Plan your day in one tap and your stops line up to cut drive time." },
            { title: "Deposits on recoveries", body: "Ask for 50% up front on green-to-clean so chemicals are covered." },
            { title: "Photo job reports", body: "Send a photo and a note after each visit, so the customer sees the clear water too.", feature: "job-reports" },
        ],
        faqs: [
            {
                question: "Can I send a report after each pool visit?",
                answer: "Yes. After a job, send a branded report with your photos and notes, a pay link for anything owed and a tip button.",
            },
            {
                question: "Does it plan routes for weekly stops?",
                answer: "Yes. Open the day and tap Plan route. Swathbook orders your booked stops by drive time and arrival windows.",
            },
            {
                question: "Do weekly customers rebook automatically?",
                answer: "Not yet. Recurring plans that rebook themselves are on the roadmap. Today you add each visit as a booking.",
            },
        ],
        guides: ["plan-a-service-route", "stop-no-shows-with-deposits", "how-to-price-service-jobs"],
    },
    {
        id: "handyman",
        title: "Handyman Booking Software: Hourly & Flat-Rate Jobs",
        description:
            "Handyman booking software for hourly blocks and flat-rate jobs like TV mounting. Customers book online, pay a deposit and you get a planned route.",
        audience: "handymen",
        headline: "Turn a to-do list into a booking menu",
        intro:
            "Sell your time in blocks, price common jobs flat, and let customers book the slot that fits. They pay a deposit, you get a planned day instead of scattered favors.",
        photo: "handyman",
        pains: [
            { title: "Endless \"quick question\" calls", body: "Every small job starts with a twenty-minute phone call about what it'll cost." },
            { title: "Half-days that shrink", body: "A four-hour booking turns into forty minutes when the customer changes their mind on site." },
            { title: "Hard to say no", body: "Without a set menu, you end up doing odd jobs at odd prices." },
        ],
        fit: [
            { title: "Hourly and flat-rate services", body: "Offer a handyman hour, a half-day block and fixed-price jobs side by side." },
            { title: "Deposits that hold the block", body: "A deposit on a half-day keeps the customer committed to the time you set aside." },
            { title: "Job notes", body: "Record what you did and what's left, with photos, for the next visit.", feature: "job-reports" },
        ],
        faqs: [
            {
                question: "Can I sell my time by the hour?",
                answer: "Yes. Make a service like Handyman hour or Half-day block with its own duration and price, next to flat-rate jobs like TV mounting.",
            },
            {
                question: "Can customers book several small jobs at once?",
                answer: "Yes. Customers can pick more than one service in a booking, and the time adds up.",
            },
            {
                question: "Do I need a website?",
                answer: "No. Your Swathbook link is a booking page with your services, prices, photos and service area. Share it on Google, Facebook or in texts.",
            },
        ],
        guides: ["get-more-bookings-from-google", "stop-no-shows-with-deposits", "how-to-price-service-jobs", "service-cancellation-policy-template"],
    },
    {
        id: "mobile-pet-grooming",
        title: "Mobile Pet Grooming Booking Software",
        description:
            "Mobile grooming software: pet parents book the van online, pay a deposit and you save pet notes with every address. Plan your route and get paid on the spot.",
        audience: "mobile groomers",
        headline: "Pet parents book the van. You groom, not chase messages.",
        intro:
            "Baths, full grooms and nail trims on one page with prices up front. Temperament notes, gate codes and the back-door instructions stay with the address.",
        photo: "dogGrooming",
        pains: [
            { title: "Messages at midnight", body: "Pet parents text whenever they think of it, and you answer between dogs." },
            { title: "Last-minute cancellations", body: "An empty slot in a mobile van can't be filled by a walk-in." },
            { title: "Remembering every pup", body: "Which dog bites at the nails? Which one needs the side gate? It's all in your head." },
        ],
        fit: [
            { title: "A menu with real prices", body: "Bath and brush, full groom and nail trims with times and prices pet parents see before they book." },
            { title: "Deposits for longer grooms", body: "A small deposit on full grooms keeps your van's day full." },
            { title: "Property notes", body: "Save pet notes, gate codes and where to park at each address.", feature: "property-notes" },
        ],
        faqs: [
            {
                question: "Where do I keep notes about each dog?",
                answer: "Notes are saved with the customer and the property, so details like temperament and entry instructions are there on every visit.",
            },
            {
                question: "Can I take a deposit for full grooms only?",
                answer: "Yes. Deposits are per service, so nail trims can be free to book and full grooms can need a deposit.",
            },
            {
                question: "Do pet parents need an app?",
                answer: "No. They book from your link in any browser. They can sign in with their email later to see their bookings in one place.",
            },
        ],
        guides: ["stop-no-shows-with-deposits", "get-more-bookings-from-google", "how-to-price-service-jobs", "service-cancellation-policy-template"],
    },
    {
        id: "leaf-cleanup",
        title: "Leaf Removal & Fall Cleanup Booking Software",
        description:
            "Book fall leaf cleanups online, price by yard size, take deposits and route crews before the season fills up. Swathbook helps you sell out the fall rush.",
        audience: "fall cleanup crews",
        headline: "Sell out the fall rush before the first leaf drops",
        intro:
            "Put small-yard and large-yard cleanups on your link in September. Customers grab open days, pay up front, and you plan each day by neighborhood.",
        photo: "leafRaking",
        pains: [
            { title: "Six weeks, a hundred calls", body: "Fall cleanup demand comes all at once, and you can't answer it from a ladder." },
            { title: "Crossing town for one yard", body: "Bookings in random order mean the trailer spends the day on the highway." },
            { title: "Rainy weeks in November", body: "Wet leaves and storms push jobs back, and every customer needs a new date." },
        ],
        fit: [
            { title: "Book the season early", body: "Customers pick an open day themselves and pay a deposit, so your calendar fills while you work." },
            { title: "Neighbor pricing", body: "Discount days you're already on their block, so cleanups cluster by street.", feature: "neighbor-pricing" },
            { title: "Rain-day rescheduling", body: "Move a wet day's jobs in a couple of taps with emails sent for you.", feature: "rain-days" },
        ],
        faqs: [
            {
                question: "Can I price leaf cleanup by yard size?",
                answer: "Yes. List small and large yard cleanups as separate services, or price by area and let customers outline the yard on a satellite photo.",
            },
            {
                question: "Can I stop taking bookings when the season is full?",
                answer: "Customers can only book times you have open, so once your working hours are booked there's nothing left to take.",
            },
            {
                question: "Can I add gutter clearing as an add-on?",
                answer: "Yes. Make it its own service and customers can add it to their cleanup in the same booking.",
            },
        ],
        guides: ["plan-a-service-route", "stop-no-shows-with-deposits", "how-to-price-service-jobs", "rainy-day-schedule-plan"],
    },
    {
        id: "pest-control",
        title: "Pest Control Scheduling Software for Small Teams",
        description:
            "Pest control scheduling software for treatments and inspections. Customers book online, inspections are paid up front, and every tech gets property notes.",
        audience: "pest control pros",
        headline: "Book treatments online and send techs in prepared",
        intro:
            "General treatments, mosquito sprays and inspections on one booking page. Inspections are paid when they're booked, and pets and gate notes ride along with every job.",
        photo: "pestControl",
        pains: [
            { title: "Free inspections that go nowhere", body: "A drive, a crawlspace and an hour, for a homeowner who was just curious." },
            { title: "Gate codes and pets", body: "Techs radio back for codes or skip a yard because the dog is out." },
            { title: "Treatment history in a binder", body: "What was applied last time, and where, is hard to find on site." },
        ],
        fit: [
            { title: "Paid inspections", body: "Set a 100% deposit on inspections so serious customers book and pay up front." },
            { title: "Property notes", body: "Pets, gate codes and a pinned map of the property for every tech.", feature: "property-notes" },
            { title: "Job reports", body: "Send what was treated, with photos, after each visit.", feature: "job-reports" },
        ],
        faqs: [
            {
                question: "Can I charge for termite inspections when they're booked?",
                answer: "Yes. Set the inspection's deposit to 100% and the customer pays it to book.",
            },
            {
                question: "Can I send a service report after a treatment?",
                answer: "Yes. Job reports include your notes and photos, a pay link for any balance, and a tip button.",
            },
            {
                question: "Does Swathbook handle quarterly plans?",
                answer: "You can book each visit today. Recurring plans that rebook themselves are on the roadmap.",
            },
        ],
        guides: ["stop-no-shows-with-deposits", "get-more-bookings-from-google", "how-to-price-service-jobs", "service-cancellation-policy-template"],
    },
    {
        id: "painting",
        title: "Painting Contractor Booking & Deposit Software",
        description:
            "Software for painting contractors to book estimate visits and jobs online, collect material deposits up front and keep every job tied to a customer.",
        audience: "painters",
        headline: "Collect the materials deposit before the first coat",
        intro:
            "Customers book a free estimate visit or a priced job like a single room or a fence stain. Deposits cover paint and supplies, and every job stays tied to the customer.",
        photo: "housePainting",
        pains: [
            { title: "Buying paint on a promise", body: "You front materials for jobs that get pushed or cancelled." },
            { title: "Estimates by phone tag", body: "Setting up one estimate visit takes three calls and a voicemail." },
            { title: "Jobs that run long", body: "Without clear time blocks, a one-room job eats a second day." },
        ],
        fit: [
            { title: "Material deposits", body: "Set 30% or a flat amount per service so materials are paid for up front." },
            { title: "Free estimate visits", body: "List estimate visits at no charge, and customers book them from your open times." },
            { title: "Before and after reports", body: "Show the finished room or fence with photos and a pay link.", feature: "job-reports" },
        ],
        faqs: [
            {
                question: "Can I offer free estimates on my booking page?",
                answer: "Yes. Add an estimate visit with a price of zero and customers book it like any other service.",
            },
            {
                question: "How do deposits for materials work?",
                answer: "Set a percentage or flat deposit per service. It's paid when the customer books, and the balance is collected after the job.",
            },
            {
                question: "Can I quote a bigger job after the estimate?",
                answer: "You can list the job as priced by quote and add it to your schedule from the dashboard. Built-in quotes that customers approve online are on the roadmap.",
            },
        ],
        guides: ["stop-no-shows-with-deposits", "get-more-bookings-from-google", "how-to-price-service-jobs", "rainy-day-schedule-plan"],
    },
    {
        id: "fencing",
        title: "Fence Contractor Scheduling Software",
        description:
            "Scheduling software for fence contractors: book estimate visits and repairs online, take deposits on installs and route each crew. Free 7-day trial.",
        audience: "fence contractors",
        headline: "Estimate visits booked online, installs secured with a deposit",
        intro:
            "Homeowners book an estimate visit or a repair from your open times. Gate installs and bigger jobs take a deposit, and crews get property notes before they dig.",
        photo: "fence",
        pains: [
            { title: "Phone tag for every estimate", body: "Scheduling a 30-minute estimate takes longer than the estimate." },
            { title: "Installs that slip", body: "Customers delay once the posts are ordered, and your crew sits idle." },
            { title: "Underground surprises", body: "Sprinkler lines and dog runs show up the moment the auger does." },
        ],
        fit: [
            { title: "Online estimate booking", body: "Customers pick an estimate slot from your real availability, with no calls." },
            { title: "Deposits on installs", body: "Take 30% or a flat amount when the job is booked to cover materials." },
            { title: "Property maps", body: "Pin sprinkler heads and hazards so the crew knows before they dig.", feature: "property-notes" },
        ],
        faqs: [
            {
                question: "Can homeowners book a fence estimate online?",
                answer: "Yes. Add an estimate visit as a service, free or paid, and homeowners book it from your open times.",
            },
            {
                question: "Can I require a deposit on a gate install?",
                answer: "Yes. Deposits are per service as a percentage or flat amount, paid when the job is booked.",
            },
            {
                question: "Can I assign jobs to different crews?",
                answer: "On the Crew plan, invite your team, assign each job to a member and plan routes for up to 5 drivers.",
            },
        ],
        guides: ["stop-no-shows-with-deposits", "get-more-bookings-from-google", "how-to-price-service-jobs", "rainy-day-schedule-plan"],
    },
    {
        id: "snow-removal",
        title: "Snow Removal Scheduling & Route Software",
        description:
            "Snow removal software to sell plowing and shoveling online, take deposits on seasonal contracts and run each storm-day route in the best order.",
        audience: "snow removal crews",
        headline: "Sell the season before the first storm, then plow in the right order",
        intro:
            "Seasonal contracts and per-visit plowing go on one link. Take a deposit on contracts in the fall, and on storm days plan the route so the truck never doubles back.",
        photo: "snowShoveling",
        pains: [
            { title: "Selling contracts in a blizzard", body: "Customers call when it snows, which is exactly when you can't answer." },
            { title: "Storm-day chaos", body: "Forty driveways and no clear order means the last customer waits until noon." },
            { title: "Getting paid in spring", body: "Per-visit invoices pile up and get paid when the snow's long gone." },
        ],
        fit: [
            { title: "Seasonal contract deposits", body: "Sell contracts with a 50% deposit in the fall, before the first flake." },
            { title: "Storm-day routing", body: "Plan the day's stops by drive time so the route never doubles back." },
            { title: "Card payment after each visit", body: "Send the bill when the driveway's clear and customers pay from their phone." },
        ],
        faqs: [
            {
                question: "Can I sell seasonal snow contracts online?",
                answer: "Yes. Add a seasonal contract as a service with its price and deposit, and customers buy it from your booking page.",
            },
            {
                question: "How does routing work on a storm day?",
                answer: "Open the day and tap Plan route. Swathbook orders the stops by drive time and arrival windows, and you can re-plan if a job moves.",
            },
            {
                question: "Can I bill per push?",
                answer: "Yes. Make per-visit plowing its own service and send the final bill after each visit for card payment.",
            },
        ],
        guides: ["plan-a-service-route", "stop-no-shows-with-deposits", "how-to-price-service-jobs"],
    },
];

export const tradePages = pages;

export function findTradePage(id: string): (TradePageCopy & { trade: Trade }) | null {
    const page = pages.find((entry) => entry.id === id);
    const trade = page ? findTrade(page.id) : undefined;
    return page && trade ? { ...page, trade } : null;
}
