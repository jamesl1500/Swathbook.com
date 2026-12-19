import { expect, test, type Page } from "@playwright/test";
import { addCrewMember, addJob, admin, createBusiness, createUser, memberIdFor } from "../support/admin";
import { expectOnPath, logIn, openTab } from "../support/auth";
import { uniqueEmail, uniqueId } from "../support/data";
import { env } from "../support/env";
import { todayAt, tomorrowAt } from "../support/time";

/**
 * The team's side of the product, by role: what a crew member, an admin and
 * the owner each see and can do, then Swathbook's own staff inboxes.
 */
const MANAGER_PAGES = [
    "/dashboard/services",
    "/dashboard/link",
    "/dashboard/payouts",
    "/dashboard/team",
    "/dashboard/billing",
    "/dashboard/schedule/new",
    "/dashboard/schedule/availability",
    "/dashboard/schedule/rain",
    "/dashboard/customers/new",
];

async function createTeam() {
    const owner = await createUser({ fullName: "Olive Owner" });
    const business = await createBusiness(owner.id, { name: "Shine On Detailing", openEveryDay: true });
    const crew = await addCrewMember(business.id, "Carl Crew");
    const ownerMemberId = await memberIdFor(business.id, owner.id);
    const job = (customerName: string, start: Date, memberId: string | null) =>
        addJob(business.id, { start, memberId, customerName, lat: 30.2, lng: -97.7 });
    return { owner, business, crew, ownerMemberId, job };
}

async function signIn(page: Page, user: { email: string; password: string }) {
    await logIn(page, user.email, user.password);
    await expectOnPath(page, "/dashboard");
}

/** One of the Overview's headline numbers, by its label. */
function stat(page: Page, label: string) {
    return page.getByText(label, { exact: true }).locator("xpath=..");
}

test.describe("crew member", () => {
    test("a day on the phone: my jobs, start, finish", async ({ page }) => {
        await page.setViewportSize({ width: 390, height: 844 });
        const { crew, ownerMemberId, job } = await createTeam();
        const mine = await job("Mia Mine", todayAt(13).at, crew.memberId);
        await job("Oscar Other", todayAt(15).at, ownerMemberId);
        await job("Nora Next", tomorrowAt(9).at, crew.memberId);
        await job("Otto Other", tomorrowAt(11).at, ownerMemberId);

        // Overview is about their own day, like Schedule and Bookings.
        await signIn(page, crew);
        await expect(page.getByRole("link", { name: /Mia Mine/ })).toBeVisible();
        await expect(page.getByText("Oscar Other")).toHaveCount(0);
        await expect(stat(page, "Your jobs today")).toContainText("1");
        await expect(stat(page, "Next 7 days")).toContainText("2");

        await page.getByRole("navigation", { name: "Dashboard" }).filter({ visible: true }).getByRole("link", { name: "Bookings" }).click();
        await expect(page.getByRole("heading", { level: 1, name: "Bookings" })).toBeVisible();
        await page.goto("/dashboard/bookings?view=all");
        await expect(page.getByTestId("booking-row")).toHaveCount(2);
        await expect(page.getByText(/(Oscar|Otto) Other/)).toHaveCount(0);

        await page.goto(`/dashboard/schedule/${mine.bookingId}`);
        await expect(page.getByRole("heading", { level: 1, name: "Mia Mine" })).toBeVisible();
        await expect(page.getByText("$45")).toHaveCount(0);
        await page.getByRole("button", { name: "Start job" }).click();
        await expect(page.getByText("In progress", { exact: true }).first()).toBeVisible();
        await page.getByRole("button", { name: "Mark complete" }).click();
        // Exact: "Mark complete" followed by "Directions" also contains "completed".
        await expect(page.getByText("Completed", { exact: true }).first()).toBeVisible();
        const { data } = await admin.from("bookings").select("status").eq("id", mine.bookingId).single();
        expect(data?.status).toBe("completed");
    });

    test("tab counts match the jobs listed", async ({ page }) => {
        const { crew, ownerMemberId, job } = await createTeam();
        await job("Nora Next", tomorrowAt(9).at, crew.memberId);
        await job("Otto Other", tomorrowAt(11).at, ownerMemberId);
        await job("Olga Other", tomorrowAt(13).at, ownerMemberId);
        await signIn(page, crew);
        await page.goto("/dashboard/bookings");
        await expect(page.getByTestId("booking-row")).toHaveCount(1);
        await expect(page.getByTestId("count-upcoming")).toHaveText("1");
    });

    test("can open a teammate's job but not change it, and manager pages stay shut", async ({ page }) => {
        const { crew, ownerMemberId, job } = await createTeam();
        const other = await job("Otto Other", tomorrowAt(11).at, ownerMemberId);
        await signIn(page, crew);
        await page.goto(`/dashboard/schedule/${other.bookingId}`);
        await expect(page.getByRole("heading", { level: 1, name: "Otto Other" })).toBeVisible();
        await expect(page.getByRole("button", { name: /Start job|Mark complete|More actions/ })).toHaveCount(0);
        await expect(page.getByRole("tab", { name: /Payments/ })).toHaveCount(0);
        for (const path of MANAGER_PAGES) {
            await page.goto(path);
            await expect(page.getByRole("heading", { name: "Owners and admins only" }), path).toBeVisible();
        }
    });

    test("isn't asked to accept requests they can't accept", async ({ page }) => {
        const { business, crew, job, ownerMemberId } = await createTeam();
        const { customerId } = await job("Rita Request", tomorrowAt(9).at, ownerMemberId);
        const { error } = await admin.from("bookings").insert({
            business_id: business.id,
            customer_id: customerId,
            assigned_member_id: crew.memberId,
            status: "requested",
            scheduled_start: tomorrowAt(11).at.toISOString(),
            scheduled_end: tomorrowAt(12).at.toISOString(),
        });
        expect(error).toBeNull();
        await signIn(page, crew);
        await expect(stat(page, "Next 7 days")).toBeVisible();
        await expect(page.getByText(/waiting for you to accept/)).toHaveCount(0);
    });
});

test.describe("admin", () => {
    test("runs the day, but billing and roles stay with the owner", async ({ page }) => {
        const { business, crew, ownerMemberId, job } = await createTeam();
        const lead = await addCrewMember(business.id, "Ada Admin");
        await admin.from("business_members").update({ role: "admin" }).eq("id", lead.memberId);
        const other = await job("Otto Other", tomorrowAt(11).at, ownerMemberId);

        await signIn(page, lead);
        await page.goto(`/dashboard/schedule/${other.bookingId}`);
        await openTab(page, "Schedule");
        await page.getByLabel("Assigned to").selectOption({ label: "Carl Crew" });
        await expect(page.getByText("Job reassigned.")).toBeVisible();
        const { data } = await admin.from("bookings").select("assigned_member_id").eq("id", other.bookingId).single();
        expect(data?.assigned_member_id).toBe(crew.memberId);

        for (const path of ["/dashboard/services", "/dashboard/link", "/dashboard/schedule/availability", "/dashboard/customers/new"]) {
            await page.goto(path);
            await expect(page.getByRole("heading", { level: 1 }), path).toBeVisible();
            await page.waitForLoadState("networkidle");
            await expect(page.getByRole("heading", { name: "Owners and admins only" }), path).toHaveCount(0);
        }

        // Can bring in crew, but not more admins, and can't touch the owner or roles.
        await page.goto("/dashboard/team");
        await expect(page.getByTestId("team-member")).toHaveCount(3);
        await expect(page.locator("#invite-role option")).toHaveText(["Crew"]);
        await expect(page.getByTestId("team-member").filter({ hasText: "Olive Owner" }).getByRole("button")).toHaveCount(0);
        await expect(page.getByLabel("Role for Carl Crew")).toHaveCount(0);
        const invited = uniqueEmail("newcrew");
        await page.getByLabel("Email").fill(invited);
        await page.getByRole("button", { name: "Send invite" }).click();
        await expect(page.getByText(`Invite sent to ${invited}.`)).toBeVisible();

        await page.goto("/dashboard/billing");
        await expect(page.getByText("Only the business owner can change the plan.")).toBeVisible();
    });
});

test.describe("owner", () => {
    test("promotes, demotes and removes a teammate, and access follows", async ({ page, browser }) => {
        test.setTimeout(90_000);
        const { owner, crew, job } = await createTeam();
        const { bookingId } = await job("Nora Next", tomorrowAt(9).at, crew.memberId);
        const crewPage = await (await browser.newContext()).newPage();
        await signIn(crewPage, crew);

        await signIn(page, owner);
        await page.goto("/dashboard/team");
        await page.getByLabel("Role for Carl Crew").selectOption("admin");
        await expect(page.getByText("They're an admin now.")).toBeVisible();
        await crewPage.goto("/dashboard/services");
        await expect(crewPage.getByText("Weekly mow").first()).toBeVisible();

        await page.getByLabel("Role for Carl Crew").selectOption("crew");
        await expect(page.getByText("They're on the crew now.")).toBeVisible();
        await crewPage.reload();
        await expect(crewPage.getByRole("heading", { name: "Owners and admins only" })).toBeVisible();

        page.once("dialog", (dialog) => dialog.accept());
        await page.getByRole("button", { name: "Remove Carl Crew" }).click();
        await expect(page.getByText("Removed from the team. Their jobs are now unassigned.")).toBeVisible();
        const { data } = await admin.from("bookings").select("assigned_member_id, status").eq("id", bookingId).single();
        expect(data).toEqual({ assigned_member_id: null, status: "confirmed" });
        await crewPage.goto("/dashboard");
        await expectOnPath(crewPage, "/onboarding");
    });

    test("a paused business isn't called ready for bookings", async ({ page }) => {
        const { owner, business } = await createTeam();
        await admin.from("businesses").update({ is_published: false }).eq("id", business.id);
        await signIn(page, owner);
        await expect(page.getByTestId("booking-link")).toBeVisible();
        await expect(page.getByRole("heading", { name: /is ready for bookings/ })).toHaveCount(0);
        await expect(page.getByRole("heading", { name: /isn't taking bookings/ })).toBeVisible();
    });
});

test.describe("Swathbook staff", () => {
    test("signs in, works the feedback inbox, and moves on to investors", async ({ page }) => {
        const note = `Love the route planner ${uniqueId()}`;
        const feedback = await admin.from("feedback").insert({ source: "web", kind: "praise", message: note, email: uniqueEmail("fan"), contact_ok: true });
        expect(feedback.error).toBeNull();
        const investor = uniqueEmail("investor");
        const interest = await admin
            .from("investor_interest")
            .insert({ full_name: "Ada Park", email: investor, investor_type: "fund", check_size: "25k_100k", accredited: true });
        expect(interest.error).toBeNull();

        const staff = await createUser({ fullName: "Sam Staff", email: env.staffEmail });
        await logIn(page, staff.email, staff.password, { next: "/admin/feedback" });
        await expectOnPath(page, "/admin/feedback");

        await page.getByRole("navigation", { name: "Filter feedback" }).getByRole("link", { name: "Praise" }).click();
        await expect(page).toHaveURL(/kind=praise/);
        const card = page.getByTestId("feedback-inbox").getByRole("listitem").filter({ hasText: note });
        await card.getByLabel("Status").selectOption("done");
        await card.getByRole("button", { name: "Save" }).click();
        await expect.poll(async () => (await admin.from("feedback").select("status").eq("message", note).single()).data?.status).toBe("done");
        // Finished notes leave the open list.
        await page.goto("/admin/feedback?kind=praise");
        await expect(page.getByRole("heading", { level: 1, name: "Feedback" })).toBeVisible();
        await expect(page.getByText(note)).toHaveCount(0);

        await page.getByRole("navigation", { name: "Staff" }).getByRole("link", { name: "Investors" }).click();
        await expectOnPath(page, "/admin/investors");
        await expect(page.getByTestId("investor-inbox").getByRole("listitem").filter({ hasText: investor })).toBeVisible();
    });

    test("a signed-out visit to either inbox comes back there after login", async ({ browser }) => {
        const staff = await createUser({ fullName: "Sam Staff", email: env.staffEmail });
        for (const path of ["/admin/feedback", "/admin/investors"]) {
            const page = await (await browser.newContext()).newPage();
            await page.goto(path);
            await expectOnPath(page, "/auth/login");
            await page.getByLabel("Email").fill(staff.email);
            await page.getByLabel("Password", { exact: true }).fill(staff.password);
            await page.getByRole("button", { name: "Log in" }).click();
            await expectOnPath(page, path);
        }
    });
});
