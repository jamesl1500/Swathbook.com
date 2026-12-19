import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { routes } from "@/libs/routes";
import { cn } from "@/libs/utils";

const pages = [
  { href: routes.feedbackInbox, label: "Feedback" },
  { href: routes.investorInbox, label: "Investors" },
] as const;

/** The top bar on Swathbook's own staff pages, with a tab for each inbox. */
export function StaffHeader({ current }: { current: (typeof pages)[number]["href"] }) {
  return (
    <header className="border-b border-line bg-card">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
        <Logo href={routes.home} wordmarkClassName="hidden sm:inline" />
        <nav aria-label="Staff" className="flex gap-1">
          {pages.map((page) => (
            <Link
              key={page.href}
              href={page.href}
              aria-current={page.href === current ? "page" : undefined}
              className={cn(
                "inline-flex min-h-11 items-center rounded-full px-4 text-sm font-semibold",
                page.href === current ? "bg-brand-600 text-paper" : "text-ink-soft hover:bg-paper-deep hover:text-ink",
              )}
            >
              {page.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
