import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { siteConfig } from "@/libs/globals/site";
import { directoryTrades } from "@/libs/marketing/directory";
import { findTrade } from "@/libs/marketing/content";
import { routes, tradeDirectoryPath, tradeLandingPath } from "@/libs/routes";
import { SignupLink } from "./signup-link";

/** Trades with their own landing page, linked from every page. */
const footerTrades = ["lawn-care", "house-cleaning", "mobile-detailing", "pressure-washing", "plumbing", "landscaping"];

const columns = [
  {
    title: "Product",
    links: [
      { href: routes.features, label: "Features" },
      { href: routes.pricing, label: "Pricing" },
      { href: routes.guides, label: "Guides" },
      { href: routes.noShowCalculator, label: "No-show calculator" },
      { href: routes.signup, label: "Get your link" },
      { href: routes.login, label: "Log in" },
    ],
  },
  {
    title: "By trade",
    links: [
      ...footerTrades.map((id) => ({ href: tradeLandingPath(id), label: findTrade(id)!.name })),
      { href: routes.industries, label: "All trades" },
    ],
  },
  {
    // Crawlable links into the directory, so every trade page is one hop from anywhere.
    title: "Find a pro",
    links: [
      ...directoryTrades.slice(0, 5).map((trade) => ({ href: tradeDirectoryPath(trade.id), label: trade.name })),
      { href: routes.findBusinesses, label: "All businesses" },
      { href: routes.customerJobs, label: "My bookings" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: routes.about, label: "About" },
      { href: routes.contact, label: "Contact" },
      { href: routes.investors, label: "Investors" },
      { href: routes.terms, label: "Terms of service" },
      { href: routes.privacy, label: "Privacy policy" },
    ],
  },
];

const columnLink = "inline-flex min-h-9 items-center text-sm text-paper/85 transition-colors hover:text-sun";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-ink text-paper">
      <div className="relative mx-auto max-w-6xl px-4 pb-10 pt-16 sm:px-6">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)]">
          <div className="max-w-sm">
            <Logo tone="paper" />
            <p className="mt-4 leading-relaxed text-paper/80">
              Booking, deposits, payments and optimized routes for every trade that drives to its customers:
              detailers, cleaners, landscapers, plumbers and more.
            </p>
            <SignupLink
              placement="footer"
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-sun px-5 text-sm font-semibold text-ink transition-colors hover:bg-[#f2621a]"
            >
              Start your free trial
              <ArrowRight className="size-4" aria-hidden="true" />
            </SignupLink>
            <a
              href={`mailto:${siteConfig.supportEmail}`}
              className="mt-5 flex min-h-11 items-center gap-2 text-sm text-paper/80 hover:text-paper"
            >
              <Mail className="size-4 text-sky" aria-hidden="true" />
              {siteConfig.supportEmail}
            </a>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
            {columns.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <p className="label-tag text-sky">{column.title}</p>
                <ul className="mt-4 space-y-1">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      {link.href === routes.signup ? (
                        <SignupLink placement="footer" className={columnLink}>
                          {link.label}
                        </SignupLink>
                      ) : (
                        <Link href={link.href} className={columnLink}>
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-paper/15 pt-6 text-sm text-paper/75 sm:flex-row sm:items-center sm:justify-between">
          <p>© {siteConfig.legalName}. All rights reserved.</p>
          <p>Made for the trades that come to you.</p>
        </div>
      </div>
    </footer>
  );
}
