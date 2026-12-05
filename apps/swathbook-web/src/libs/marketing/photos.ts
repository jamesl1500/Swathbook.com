/**
 * photos.ts
 *
 * Unsplash photos used on the marketing pages, free under the Unsplash
 * License (https://unsplash.com/license). They're served straight from
 * Unsplash's image CDN, which resizes, crops and converts to AVIF/WebP per
 * request, so the site ships no image files and the Next.js server does no
 * image work. The CSP allows images.unsplash.com for this (src/libs/csp.ts).
 *
 * Credits aren't required by the license, but each photo carries its
 * photographer so the page can credit them.
 *
 * @module src/libs/marketing/photos
 * @since 1.0.0
 */

export const UNSPLASH_IMAGES = "https://images.unsplash.com";

export type Photo = {
    /** The image's path on images.unsplash.com: photo-<timestamp>-<hash>. */
    id: string;
    alt: string;
    photographer: string;
    /** Unsplash username, without the @. */
    username: string;
    /** The photo's page on unsplash.com. */
    page: string;
};

export const photos = {
    lawnMowing: {
        id: "photo-1734303023491-db8037a21f09",
        alt: "A landscaper mowing a customer's lawn",
        photographer: "Michael Smith",
        username: "cutabovelandscapingnc",
        page: "https://unsplash.com/photos/a-man-mowing-a-lawn-with-a-lawn-mower-bsld7GjQwjI",
    },
    houseCleaning: {
        id: "photo-1758273238415-01ec03d9ef27",
        alt: "A cleaner mopping a bright, modern living room",
        photographer: "Vitaly Gariev",
        username: "silverkblack",
        page: "https://unsplash.com/photos/a-woman-mops-a-bright-modern-living-room-floor-2NcTLdFHpH8",
    },
    carDetailing: {
        id: "photo-1780558852670-3f49298ecc1f",
        alt: "A detailer polishing a blue car's hood with an orbital buffer",
        photographer: "Luay Barani",
        username: "luaybarani",
        page: "https://unsplash.com/photos/person-polishing-a-blue-cars-hood-with-an-orbital-buffer-iXpjQNP__EQ",
    },
    plumber: {
        id: "photo-1749532125405-70950966b0e5",
        alt: "A plumber repairing pipes in a bathroom",
        photographer: "bhagya laxmi",
        username: "bhagya_laxmi",
        page: "https://unsplash.com/photos/a-plumber-repairs-plumbing-in-a-bathroom-jaP5ClBdIyU",
    },
    pressureWashing: {
        id: "photo-1677956787377-a0f32c0974af",
        alt: "A worker in a yellow jacket using a pressure washer",
        photographer: "Adrian Raudaschl",
        username: "raudaschl",
        page: "https://unsplash.com/photos/a-man-in-a-yellow-jacket-is-using-a-pressure-washer-e2k842P9a2I",
    },
    landscaping: {
        id: "photo-1734079692079-aae7e24a7035",
        alt: "Hands pressing fresh sod into the soil",
        photographer: "FRAEM GmbH",
        username: "fraem",
        page: "https://unsplash.com/photos/person-pressing-fresh-sod-into-soil-5xML_2EClnA",
    },
    poolCleaning: {
        id: "photo-1509577330292-0532d33c053e",
        alt: "A pool tech cleaning a backyard pool",
        photographer: "aftab chandsha",
        username: "aftab417",
        page: "https://unsplash.com/photos/man-cleaning-pool-cC7Ko9jr3aY",
    },
    handyman: {
        id: "photo-1780445392484-5fb7d5610708",
        alt: "Hands using a power tool to fasten metal roofing",
        photographer: "Sergio Martins",
        username: "smartins20",
        page: "https://unsplash.com/photos/hands-using-a-tool-to-fasten-metal-roofing-E07VvBCSSNE",
    },
    dogGrooming: {
        id: "photo-1719464454959-9cf304ef4774",
        alt: "A small white dog getting a trim with grooming scissors",
        photographer: "Buddy AN",
        username: "stbuddyp",
        page: "https://unsplash.com/photos/a-small-white-dog-being-cut-with-a-pair-of-scissors-LpK2xddrElI",
    },
    leafRaking: {
        id: "photo-1634081727680-fa43e3237d5a",
        alt: "A red rake resting on a pile of fall leaves",
        photographer: "Wendell Shinn",
        username: "insinuwendell",
        page: "https://unsplash.com/photos/a-red-rake-laying-on-top-of-a-pile-of-leaves-xsAj4IwTYik",
    },
    pestControl: {
        id: "photo-1747659629851-a92bd71149f6",
        alt: "A technician holding a pest control sprayer",
        photographer: "MESTO Sprayers",
        username: "mesto_sprayers",
        page: "https://unsplash.com/photos/a-person-is-holding-a-spray-gun-KtU82_xkOJs",
    },
    housePainting: {
        id: "photo-1742900280861-32bed068938b",
        alt: "A painter on a ladder painting a house's exterior wall",
        photographer: "Savannah du Toit",
        username: "savdutoit",
        page: "https://unsplash.com/photos/a-painter-diligently-paints-a-wall-on-a-ladder-F-xtrkLyVLQ",
    },
    fence: {
        id: "photo-1604015641586-6fa03629f976",
        alt: "A brown wooden fence under a blue sky",
        photographer: "Justin Schwartfigure",
        username: "justinschwartfigure",
        page: "https://unsplash.com/photos/brown-wooden-fence-under-blue-sky-during-daytime-LVwbWJyOJro",
    },
    snowShoveling: {
        id: "photo-1483385573908-0a2108937c4a",
        alt: "Someone shoveling snow off a path",
        photographer: "Filip Mroz",
        username: "mroz",
        page: "https://unsplash.com/photos/person-shoveling-snow-TDiWmXb9-qk",
    },
    workVan: {
        id: "photo-1587813369290-091c9d432daf",
        alt: "A row of white work vans parked in a lot",
        photographer: "Markus Winkler",
        username: "markuswinkler",
        page: "https://unsplash.com/photos/white-vans-parked-in-mossingen-3vlGNkDep4E",
    },
    businessOwnerPhone: {
        id: "photo-1687293233269-c6df38c3662f",
        alt: "A small business owner checking bookings on her phone",
        photographer: "Omar Lopez",
        username: "omarlopez1",
        page: "https://unsplash.com/photos/a-woman-standing-in-front-of-a-counter-holding-a-cell-phone-iuBoZIZQkKM",
    },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;

/** Widths offered in srcset. Unsplash caches each size, so keep the list short. */
export const PHOTO_WIDTHS = [480, 768, 1080, 1600] as const;

/**
 * A resized, cropped URL on Unsplash's CDN. `auto=format` serves AVIF or WebP
 * to browsers that take them; `crop=entropy` keeps the busiest part in frame.
 */
export function photoUrl(photo: Photo, { width, aspect }: { width: number; aspect: number }) {
    const params = new URLSearchParams({
        auto: "format",
        fit: "crop",
        crop: "entropy",
        w: String(width),
        h: String(Math.round(width / aspect)),
        q: "70",
    });
    return `${UNSPLASH_IMAGES}/${photo.id}?${params}`;
}

/** Credit links back to Unsplash, tagged as their guidelines ask. */
export function photoCredit(photo: Photo) {
    const ref = "utm_source=swathbook&utm_medium=referral";
    return {
        photographer: photo.photographer,
        profile: `https://unsplash.com/@${photo.username}?${ref}`,
        unsplash: `https://unsplash.com/?${ref}`,
    };
}
