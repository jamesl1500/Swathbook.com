import { expect, test } from "@playwright/test";

/**
 * A trade landing page hands its trade to signup, so onboarding can start
 * on that trade's starter menu (src/app/auth/actions.ts stores it).
 */
test("claiming a link on a trade page carries the trade into signup", async ({ page }) => {
    await page.goto("/for/pool-service");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

    await page.locator("#claim-slug").fill("blue-water-pools");
    await page.getByRole("button", { name: "Claim it" }).first().click();

    await expect(page).toHaveURL(/\/auth\/signup\?/);
    const url = new URL(page.url());
    expect(url.searchParams.get("trade")).toBe("pool-service");
    expect(url.searchParams.get("slug")).toBe("blue-water-pools");
    await expect(page.getByRole("heading", { level: 1, name: "Claim your booking link" })).toBeVisible();
    // The trade page can stay in the DOM, hidden, after the client-side navigation: look inside the signup form.
    const signup = page.locator("form").filter({ has: page.getByRole("button", { name: "Create account" }) });
    await expect(signup.locator('input[type="hidden"][name="trade"]')).toHaveValue("pool-service");
});

test("the no-show calculator updates as you type", async ({ page }) => {
    await page.goto("/tools/no-show-calculator");
    // Defaults: 20 jobs a week, 48 weeks, 5% no-shows = 48 jobs lost a year.
    const jobsLost = page.getByText("Jobs lost").locator("xpath=following-sibling::dd");
    await expect(jobsLost).toHaveText("48");
    await page.getByLabel("Jobs per week").fill("40");
    await expect(jobsLost).toHaveText("96");

    // Past a bound, the field says which value the estimate uses.
    await page.getByLabel("Jobs per week").fill("600");
    await expect(page.getByText("The estimate uses 500; enter a value from 0 to 500.")).toBeVisible();
    await expect(jobsLost).toHaveText("1200");

    // Units are part of each field's accessible name.
    await expect(page.getByRole("spinbutton", { name: "Deposit you'd ask for in percent" })).toBeVisible();
});

test("the home page shows visitors their own booking page, then carries it into signup", async ({ page }) => {
    await page.goto("/");
    const preview = page.getByTestId("page-preview");
    await page.getByLabel("What's your business called?").fill("Joe's Pool & Spa");
    await page.getByLabel("What do you do?").selectOption("pool-service");
    await expect(preview.getByText("Joe's Pool & Spa")).toBeVisible();
    await expect(preview).toContainText("swathbook.com/l/joes-pool-and-spa");

    await page.getByRole("button", { name: "Make it mine" }).click();
    await expect(page).toHaveURL(/\/auth\/signup\?/);
    // The home page stays in the DOM, hidden, after navigating: look inside the signup form.
    const signup = page.locator("form").filter({ has: page.getByRole("button", { name: "Create account" }) });
    await expect(signup.getByText("swathbook.com/l/joes-pool-and-spa")).toBeVisible();
    await expect(signup.locator('input[name="trade"]')).toHaveValue("pool-service");
    await expect(signup.locator('input[name="slug"]')).toHaveValue("joes-pool-and-spa");
    await expect(signup.locator('input[name="business"]')).toHaveValue("Joe's Pool & Spa");
    await expect(signup.locator('input[name="from"]')).toHaveValue("home:preview");
    await expect(page.getByRole("heading", { name: "What happens next" })).toBeVisible();
});

test("a plain business name works in the claim form", async ({ page }) => {
    await page.goto("/features/booking-deposits");
    await page.locator("#claim-slug").fill("Joe's Lawn Care");
    await page.getByRole("button", { name: "Claim it" }).first().click();
    await expect(page.getByText("swathbook.com/l/joes-lawn-care")).toBeVisible();
});

test("invited crew aren't told to set up a business of their own", async ({ page }) => {
    await page.goto("/auth/signup?next=/invite/abc&email=sam@example.com");
    await expect(page.getByLabel("Email")).toHaveValue("sam@example.com");
    await expect(page.getByRole("heading", { name: "What happens next" })).toHaveCount(0);
});

test("on a phone, the trial button follows the reader and steps aside for the footer", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    const sticky = page.getByTestId("sticky-cta");
    await expect(sticky).toHaveCount(0);
    await page.evaluate(() => window.scrollTo({ top: 3000, behavior: "instant" }));
    await expect(sticky.getByRole("link", { name: "Start free trial" })).toHaveAttribute("href", "/auth/signup?from=home:sticky");
    await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" }));
    await expect(sticky).toHaveCount(0);

    await page.goto("/businesses");
    await page.evaluate(() => window.scrollTo({ top: 1200, behavior: "instant" }));
    await expect(sticky).toHaveCount(0);
});
