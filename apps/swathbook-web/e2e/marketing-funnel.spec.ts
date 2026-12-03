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
