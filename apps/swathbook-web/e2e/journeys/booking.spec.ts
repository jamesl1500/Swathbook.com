import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { addCrewMember, addJob, admin, createBusiness, createUser, memberIdFor } from "../support/admin";
import { expectOnPath, logIn, openTab } from "../support/auth";
import { fillAddress, fillDetails, openTimes, pickServices, pickTimeNextWeek } from "../support/booking";
import { uniqueEmail } from "../support/data";
import { linkIn, waitForEmail } from "../support/mail";
import { tomorrowAt } from "../support/time";

/**
 * The booking flow as customers live it: from the public page to a finished
 * job, and the detours in between (changing your mind, losing a slot, waiting
 * on an approval). Single screens are covered by booking-page.spec.ts.
 */
const SERVICES = [
    { name: "Weekly mow", price_cents: 4500, duration_minutes: 60 },
    { name: "Leaf cleanup", price_cents: 24000, duration_minutes: 120 },
];

async function openBusiness() {
    const owner = await createUser({ fullName: "Olive Owner" });
    const business = await createBusiness(owner.id, { name: "Northside Leaf & Lawn", openEveryDay: true, services: SERVICES });
    return { owner, business };
}

async function onlyBooking(businessId: string) {
    const { data, error } = await admin
        .from("bookings")
        .select("id, status, public_token, scheduled_start, scheduled_end, customer_notes, total_cents, booking_items(name)")
        .eq("business_id", businessId)
        .single();
    if (error) throw error;
    return data;
}

/** A booking waiting for its deposit, as create_booking makes when payouts are connected. */
async function pendingBooking(businessId: string, memberId: string) {
    const { data: customer } = await admin.from("customers").insert({ business_id: businessId, full_name: "Dee Deposit", email: uniqueEmail("dee") }).select("id").single();
    const start = tomorrowAt(14).at;
    const { data, error } = await admin
        .from("bookings")
        .insert({
            business_id: businessId,
            customer_id: customer!.id,
            assigned_member_id: memberId,
            status: "pending_payment",
            deposit_due_cents: 1000,
            hold_expires_at: new Date(Date.now() + 25 * 60_000).toISOString(),
            scheduled_start: start.toISOString(),
            scheduled_end: new Date(start.getTime() + 3_600_000).toISOString(),
        })
        .select("id, public_token")
        .single();
    if (error) throw error;
    return data;
}

async function expectAccessible(page: Page, step: string) {
    const { violations } = await new AxeBuilder({ page }).analyze();
    const serious = violations.filter((item) => item.impact === "serious" || item.impact === "critical");
    expect(
        serious.map((item) => `${item.id}: ${item.nodes.map((node) => node.target.join(" ")).join(", ")}`),
        `accessibility on the ${step} step`,
    ).toEqual([]);
}

test.describe("booking journey", () => {
    test("from the booking page to a finished job", async ({ page, browser }) => {
        test.setTimeout(120_000);
        const { owner, business } = await openBusiness();
        const crew = await addCrewMember(business.id, "Carl Crew");

        // The customer books two services.
        await page.goto(`/l/${business.slug}`);
        await pickServices(page, "Weekly mow", "Leaf cleanup");
        await fillAddress(page);
        const time = await pickTimeNextWeek(page);
        const { email } = await fillDetails(page, { notes: "Gate code 1234" });
        await page.getByRole("button", { name: "Book it" }).click();
        await expect(page.getByRole("heading", { name: "You're booked!" })).toBeVisible();
        await expect(page.getByText(time).first()).toBeVisible();
        await expect(page.getByText("$285").first()).toBeVisible();

        const booking = await onlyBooking(business.id);
        expect(booking).toMatchObject({ status: "confirmed", customer_notes: "Gate code 1234", total_cents: 28_500 });
        expect(Date.parse(booking.scheduled_end) - Date.parse(booking.scheduled_start)).toBe(180 * 60_000);

        // The confirmation email leads back to the booking.
        const confirmation = await waitForEmail(email, /Northside Leaf & Lawn/);
        await page.goto(linkIn(confirmation, /^\/booking\/[0-9a-f]{64}$/));
        await expect(page.getByRole("heading", { name: "You're booked!" })).toBeVisible();

        // The owner finds it and puts Carl on it.
        const ownerPage = await (await browser.newContext()).newPage();
        await logIn(ownerPage, owner.email, owner.password);
        await expectOnPath(ownerPage, "/dashboard");
        await ownerPage.goto("/dashboard/bookings");
        await ownerPage.getByTestId("booking-row").filter({ hasText: "Pat Customer" }).getByRole("link").first().click();
        await expectOnPath(ownerPage, `/dashboard/schedule/${booking.id}`);
        await expect(ownerPage.getByText("Gate code 1234")).toBeVisible();
        await openTab(ownerPage, "Schedule");
        await ownerPage.getByRole("tabpanel", { name: "Schedule" }).getByLabel("Assigned to").selectOption({ label: "Carl Crew" });
        await expect(ownerPage.getByText("Job reassigned.")).toBeVisible();

        // Carl does the job while the customer follows along.
        const crewPage = await (await browser.newContext()).newPage();
        await logIn(crewPage, crew.email, crew.password);
        await expectOnPath(crewPage, "/dashboard");
        await crewPage.goto(`/dashboard/schedule/${booking.id}`);
        await crewPage.getByRole("button", { name: "Start job" }).click();
        await expect(crewPage.getByText("In progress").first()).toBeVisible();
        await page.reload();
        await expect(page.getByRole("heading", { name: "Work in progress" })).toBeVisible();
        await crewPage.getByRole("button", { name: "Mark complete" }).click();
        await expect(crewPage.getByText("Completed", { exact: true }).first()).toBeVisible();

        // The customer gets their report.
        await page.reload();
        await expect(page.getByRole("heading", { name: "All done" })).toBeVisible();
        await page.getByTestId("report-link").click();
        await expectOnPath(page, `/booking/${booking.public_token}/report`);
    });

    test("going back to change the service keeps everything else", async ({ page }) => {
        const { business } = await openBusiness();
        await page.goto(`/l/${business.slug}`);
        await pickServices(page, "Weekly mow");
        await fillAddress(page, { line1: "22 Elm St" });
        await pickTimeNextWeek(page);
        const { email } = await fillDetails(page);

        for (const heading of ["Pick a time", "Where should we come?", "What can we do for you?"]) {
            await page.getByRole("button", { name: "Back" }).click();
            await expect(page.getByRole("heading", { name: heading })).toBeVisible();
        }
        await page.getByRole("checkbox", { name: /Weekly mow/ }).uncheck();
        await pickServices(page, "Leaf cleanup");
        await expect(page.getByLabel("Street address")).toHaveValue("22 Elm St");
        await page.getByRole("button", { name: "Continue" }).click();

        // A different service needs a fresh time.
        await expect(page.getByRole("heading", { name: "Pick a time" })).toBeVisible();
        await expect(page.getByRole("button", { name: "Continue" })).toBeDisabled();
        await expect(page.getByRole("button", { name: "Later" })).toBeEnabled();
        await openTimes(page).first().click();
        await page.getByRole("button", { name: "Continue" }).click();
        await expect(page.getByLabel("Email")).toHaveValue(email);
        await page.getByRole("button", { name: "Book it" }).click();
        await expect(page.getByRole("heading", { name: "You're booked!" })).toBeVisible();
        expect((await onlyBooking(business.id)).booking_items).toEqual([{ name: "Leaf cleanup" }]);
    });

    test("losing the slot to someone else says so, and another time still books", async ({ page, browser }) => {
        const { business } = await openBusiness();
        const open = async (target: Page, name: string) => {
            await target.goto(`/l/${business.slug}`);
            await pickServices(target, "Weekly mow");
            await fillAddress(target);
            const time = await pickTimeNextWeek(target);
            await fillDetails(target, { name });
            return time;
        };
        const rival = await (await browser.newContext()).newPage();
        const wanted = await open(page, "Pat Customer");
        expect(await open(rival, "Faster Customer")).toBe(wanted);
        await rival.getByRole("button", { name: "Book it" }).click();
        await expect(rival.getByRole("heading", { name: "You're booked!" })).toBeVisible();

        await page.getByRole("button", { name: "Book it" }).click();
        await expect(page.getByRole("heading", { name: "Pick a time" })).toBeVisible();
        // The customer is told why they're back here.
        const problem = page.getByRole("alert").filter({ hasText: /\btime\b/i });
        await expect(problem).toBeVisible();

        await expect(page.getByRole("button", { name: "Later" })).toBeEnabled();
        await expect(page.getByRole("button", { name: wanted, exact: true })).toHaveCount(0);
        await openTimes(page).first().click();
        await page.getByRole("button", { name: "Continue" }).click();
        await expect(page.getByLabel("Your name")).toHaveValue("Pat Customer");
        // The old problem doesn't follow them to the next step.
        await expect(problem).toHaveCount(0);
        await page.getByRole("button", { name: "Book it" }).click();
        await expect(page.getByRole("heading", { name: "You're booked!" })).toBeVisible();
    });

    test("a business that approves bookings: request, approval, confirmation", async ({ page, browser }) => {
        const { owner, business } = await openBusiness();
        await admin.from("businesses").update({ auto_confirm: false }).eq("id", business.id);
        await page.goto(`/l/${business.slug}`);
        await pickServices(page, "Weekly mow");
        await fillAddress(page);
        await pickTimeNextWeek(page);
        const { email } = await fillDetails(page, { name: "Rita Request" });
        await page.getByRole("button", { name: "Book it" }).click();
        await expect(page.getByRole("heading", { name: "Request sent" })).toBeVisible();

        const ownerPage = await (await browser.newContext()).newPage();
        await logIn(ownerPage, owner.email, owner.password);
        await expectOnPath(ownerPage, "/dashboard");
        await ownerPage.goto("/dashboard/bookings?view=requests");
        await ownerPage.getByRole("button", { name: "Accept Rita Request's request" }).click();
        await expect(ownerPage.getByText("Job updated.")).toBeVisible();

        await waitForEmail(email, /confirmed|booked/i);
        await page.reload();
        await expect(page.getByRole("heading", { name: "You're booked!" })).toBeVisible();
    });

    test("an unpaid deposit: the customer sees the hold, the owner confirms without it", async ({ page, browser }) => {
        const { owner, business } = await openBusiness();
        const pending = await pendingBooking(business.id, await memberIdFor(business.id, owner.id));

        await page.goto(`/booking/${pending.public_token}`);
        await expect(page.getByRole("heading", { name: "Pay your deposit to confirm" })).toBeVisible();

        const ownerPage = await (await browser.newContext()).newPage();
        await logIn(ownerPage, owner.email, owner.password);
        await expectOnPath(ownerPage, "/dashboard");
        await ownerPage.goto(`/dashboard/schedule/${pending.id}`);
        await expect(ownerPage.getByTestId("hold-notice")).toBeVisible();
        ownerPage.once("dialog", (dialog) => dialog.accept());
        await ownerPage.getByRole("button", { name: "Confirm without deposit" }).click();
        await expect(ownerPage.getByRole("button", { name: "Start job" })).toBeVisible();

        // Nobody paid, so the timeline mustn't say so.
        await openTab(ownerPage, "Activity");
        await expect(ownerPage.getByTestId("job-timeline")).toContainText("Confirmed without the deposit");
        await expect(ownerPage.getByTestId("job-timeline")).not.toContainText("Deposit paid");
        await page.reload();
        await expect(page.getByRole("heading", { name: "You're booked!" })).toBeVisible();
    });

    test("works on a phone, and every step is accessible", async ({ page }) => {
        await page.emulateMedia({ reducedMotion: "reduce" });
        await page.setViewportSize({ width: 390, height: 844 });
        const { business } = await openBusiness();
        await page.goto(`/l/${business.slug}`);
        await expect(page.getByRole("heading", { name: "What can we do for you?" })).toBeVisible();
        await expectAccessible(page, "service");
        await pickServices(page, "Weekly mow");
        await expect(page.getByRole("heading", { name: "Where should we come?" })).toBeVisible();
        await expectAccessible(page, "address");
        await fillAddress(page);
        await expect(openTimes(page).first()).toBeVisible();
        await expectAccessible(page, "time");
        await pickTimeNextWeek(page);
        await expect(page.getByRole("heading", { name: "Your details" })).toBeVisible();
        await expectAccessible(page, "details");
        await fillDetails(page);
        await page.getByRole("button", { name: "Book it" }).click();
        await expect(page.getByRole("heading", { name: "You're booked!" })).toBeVisible();
        await expectAccessible(page, "confirmation");
    });

    test("an overlapping job the owner adds takes its times off the booking page", async ({ page }) => {
        const { owner, business } = await openBusiness();
        await addJob(business.id, {
            start: tomorrowAt(6).at,
            memberId: await memberIdFor(business.id, owner.id),
            customerName: "Early Bird",
            lat: 30.2,
            lng: -97.7,
            minutes: 120,
        });
        await page.goto(`/l/${business.slug}`);
        await pickServices(page, "Weekly mow");
        await fillAddress(page);
        await expect(page.getByRole("button", { name: "Later" })).toBeEnabled();
        const day = Number(tomorrowAt(6).date.slice(-2));
        await page.getByRole("tab", { name: new RegExp(`^[A-Z][a-z]{2}\\s*${day}$`) }).click();
        await expect(openTimes(page).first()).toHaveText("8:00 AM");
    });
});
