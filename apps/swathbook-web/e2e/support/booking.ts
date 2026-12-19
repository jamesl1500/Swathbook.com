/**
 * The public booking flow, one step at a time, so journeys read as a story.
 * Each helper waits for its step, acts, and leaves the page on the next one.
 */
import { expect, type Page } from "@playwright/test";
import { uniqueEmail } from "./data";

const TIME = /^\d{1,2}:\d{2} [AP]M$/;

export async function pickServices(page: Page, ...names: string[]) {
    await expect(page.getByRole("heading", { name: "What can we do for you?" })).toBeVisible();
    for (const name of names) await page.getByRole("checkbox", { name: new RegExp(name) }).check();
    await page.getByRole("button", { name: "Continue" }).click();
}

export async function fillAddress(page: Page, { line1 = "10 Oak Ln", city = "Austin", state = "TX", zip = "78701" } = {}) {
    await expect(page.getByRole("heading", { name: "Where should we come?" })).toBeVisible();
    await page.getByLabel("Street address").fill(line1);
    await page.getByLabel("City").fill(city);
    await page.getByLabel("State").fill(state);
    await page.getByLabel("ZIP").fill(zip);
    await page.getByRole("button", { name: "Continue" }).click();
}

/** The open times shown for the chosen day. */
export function openTimes(page: Page) {
    return page.getByRole("button", { name: TIME });
}

/**
 * Picks an open time in next week, so "today" running out of hours never
 * matters, and returns its label ("6:00 AM").
 */
export async function pickTimeNextWeek(page: Page) {
    await expect(page.getByRole("heading", { name: "Pick a time" })).toBeVisible();
    const later = page.getByRole("button", { name: "Later" });
    // "Later" comes back on once a week's times have loaded.
    await expect(later).toBeEnabled();
    const selectedDay = page.getByRole("tablist", { name: "Days" }).getByRole("tab", { selected: true });
    await expect(selectedDay).toBeVisible();
    const thisWeek = await selectedDay.textContent();
    await later.click();
    await expect(selectedDay).toBeVisible();
    await expect(selectedDay).not.toHaveText(thisWeek!);
    await expect(later).toBeEnabled();

    const first = openTimes(page).first();
    const label = (await first.textContent())!.trim();
    await first.click();
    await expect(first).toHaveAttribute("aria-pressed", "true");
    await page.getByRole("button", { name: "Continue" }).click();
    return label;
}

export async function fillDetails(page: Page, { name = "Pat Customer", email = uniqueEmail("customer"), phone = "512-555-0142", notes = "" } = {}) {
    await expect(page.getByRole("heading", { name: "Your details" })).toBeVisible();
    await page.getByLabel("Your name").fill(name);
    await page.getByLabel("Email").fill(email);
    await page.getByLabel(/^Phone/).fill(phone);
    if (notes) await page.getByLabel(/Anything we should know/).fill(notes);
    return { name, email };
}
