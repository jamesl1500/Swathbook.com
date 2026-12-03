import { describe, expect, it } from "vitest";
import { trades } from "./content";
import { findGuide, guides } from "./guides";
import { photos } from "./photos";
import { findTradePage, tradePages } from "./trade-pages";

// Rendered as "<title> · Swathbook"; e2e/seo.spec.ts holds every page to 15–70 characters.
const SUFFIX = " · Swathbook".length;

describe("marketing landing pages and guides", () => {
    const pages = [
        ...tradePages.map((page) => ({ id: `/for/${page.id}`, title: page.title, description: page.description })),
        ...guides.map((guide) => ({ id: `/guides/${guide.slug}`, title: guide.title, description: guide.description })),
    ];

    it("cover every trade except the catch-all", () => {
        const covered = tradePages.map((page) => page.id).sort();
        expect(covered).toEqual(trades.filter((trade) => trade.id !== "other").map((trade) => trade.id).sort());
        for (const page of tradePages) expect(findTradePage(page.id)?.trade.id).toBe(page.id);
    });

    it.each(pages)("$id has a search-sized title and description", ({ title, description }) => {
        expect(title.length + SUFFIX).toBeLessThanOrEqual(70);
        expect(description.length).toBeGreaterThanOrEqual(110);
        expect(description.length).toBeLessThanOrEqual(165);
    });

    it("never repeat a title, description or headline", () => {
        for (const field of ["title", "description"] as const) {
            const values = pages.map((page) => page[field]);
            expect(new Set(values).size, field).toBe(values.length);
        }
        const headlines = tradePages.map((page) => page.headline);
        expect(new Set(headlines).size).toBe(headlines.length);
    });

    it("point at photos and guides that exist", () => {
        for (const page of tradePages) {
            expect(photos[page.photo], page.id).toBeDefined();
            for (const slug of page.guides) expect(findGuide(slug), `${page.id} -> ${slug}`).not.toBeNull();
        }
        for (const guide of guides) expect(photos[guide.photo], guide.slug).toBeDefined();
    });
});
