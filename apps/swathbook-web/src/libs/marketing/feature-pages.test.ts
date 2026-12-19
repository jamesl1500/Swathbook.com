import { describe, expect, it } from "vitest";
import { pillars, standoutFeatures } from "./content";
import { featurePages, findFeaturePage, pillarFeature } from "./feature-pages";
import { findGuide, guides } from "./guides";
import { findTradePage, tradePages } from "./trade-pages";

describe("feature pages", () => {
    it("have unique slugs, titles and descriptions that fit search results", () => {
        for (const key of ["slug", "title", "description", "headline"] as const) {
            expect(new Set(featurePages.map((page) => page[key])).size, key).toBe(featurePages.length);
        }
        for (const page of featurePages) {
            expect(page.title.length, page.title).toBeLessThanOrEqual(58);
            expect(page.description.length, page.description).toBeGreaterThanOrEqual(120);
            expect(page.description.length, page.description).toBeLessThanOrEqual(165);
        }
    });

    it("only link to trades and guides that exist", () => {
        for (const page of featurePages) {
            for (const trade of page.trades) expect(findTradePage(trade), `${page.slug} -> ${trade}`).not.toBeNull();
            for (const guide of page.guides) expect(findGuide(guide), `${page.slug} -> ${guide}`).toBeTruthy();
        }
    });

    it("cover every pillar, standout feature and trade-page link", () => {
        for (const pillar of pillars) expect(findFeaturePage(pillarFeature[pillar.kicker]), pillar.kicker).not.toBeNull();
        for (const feature of standoutFeatures) expect(findFeaturePage(feature.id), feature.id).not.toBeNull();
        for (const fit of tradePages.flatMap((page) => page.fit)) if (fit.feature) expect(findFeaturePage(fit.feature), fit.feature).not.toBeNull();
    });
});

describe("guides", () => {
    it("fit search results and are each linked from a trade page", () => {
        for (const guide of guides) {
            expect(guide.title.length, guide.title).toBeLessThanOrEqual(58);
            expect(guide.description.length, guide.description).toBeGreaterThanOrEqual(110);
            expect(guide.description.length, guide.description).toBeLessThanOrEqual(165);
            expect(tradePages.some((page) => page.guides.includes(guide.slug)), guide.slug).toBe(true);
        }
    });
});
