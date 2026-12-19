"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { buttonStyles } from "@/components/ui/button";
import { matchesPath, routes } from "@/libs/routes";
import { SignupLink } from "./signup-link";

/** Pages for customers, investors and the fine print: a trial offer there is noise. */
const QUIET = [routes.findBusinesses, routes.investors, routes.contact, routes.terms, routes.privacy];

/**
 * Phones only: once the header's and hero's signup buttons have scrolled away,
 * keep one in thumb's reach. It steps aside near the end of the page, where
 * the closing call to action and the footer have their own.
 */
export function StickyCta() {
  const pathname = usePathname();
  const [shown, setShown] = useState(false);
  const quiet = matchesPath(pathname, QUIET);

  useEffect(() => {
    if (quiet) return;
    const update = () => {
      const left = document.documentElement.scrollHeight - window.scrollY - window.innerHeight;
      setShown(window.scrollY > 900 && left > 1600);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [quiet, pathname]);

  if (quiet || !shown) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-card px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 shadow-lift lg:hidden" data-testid="sticky-cta">
      <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
        <p className="text-sm leading-tight">
          <span className="block font-semibold">Free for 7 days</span>
          <span className="text-ink-soft">No credit card</span>
        </p>
        <SignupLink placement="sticky" className={buttonStyles({ variant: "accent" })}>
          Start free trial
          <ArrowRight className="size-4" aria-hidden="true" />
        </SignupLink>
      </div>
    </div>
  );
}
