import Form from "next/form";
import { routes } from "@/libs/routes";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/libs/globals/site";
import type { SignupPlacement } from "@/libs/marketing/signup-source";
import { cn } from "@/libs/utils";
import { SignupSourceInput } from "./signup-link";

/**
 * "swathbook.com/[your-name] → Claim it" form. Sends what they typed to /signup,
 * which turns it into a link ("Joe's Lawn Care" -> joes-lawn-care) and carries
 * it through to onboarding, so a plain business name is fine here.
 */
export function ClaimLinkForm({
  className,
  tone = "light",
  id = "claim-slug",
  trade,
  placement = "hero",
}: {
  className?: string;
  tone?: "light" | "dark";
  /** Unique per page when the form appears more than once. */
  id?: string;
  /** Trade id, carried through signup so onboarding starts on its starter menu. */
  trade?: string;
  /** Where on the page this is, for comparing which forms bring signups. */
  placement?: SignupPlacement;
}) {
  return (
    <Form
      action={routes.signup}
      className={cn(
        // Phones get the button on its own row, so there's room to see the name being typed.
        "flex w-full max-w-md flex-wrap items-center gap-x-1 rounded-[1.75rem] border p-1.5 pl-5 shadow-card max-sm:pl-1.5 sm:flex-nowrap sm:rounded-full",
        tone === "light" ? "border-line-strong bg-card" : "border-paper/20 bg-paper",
        className,
      )}
    >
      <SignupSourceInput placement={placement} />
      {trade ? <input type="hidden" name="trade" value={trade} /> : null}
      <label htmlFor={id} className="shrink-0 font-mono text-sm text-ink-faint max-sm:pl-3.5">
        {siteConfig.bookingLinkPrefix}
      </label>
      <input
        id={id}
        name="slug"
        placeholder="yourbusiness"
        autoComplete="off"
        autoCapitalize="none"
        spellCheck={false}
        maxLength={60}
        className="min-w-0 flex-1 bg-transparent py-2.5 font-mono text-sm font-semibold text-ink outline-none placeholder:font-normal placeholder:text-ink-faint"
      />
      <button
        type="submit"
        className="inline-flex h-11 shrink-0 items-center justify-center gap-1.5 max-sm:mt-1 max-sm:w-full rounded-full bg-sun px-5 text-sm font-semibold text-ink transition-colors hover:bg-[#f2621a]"
      >
        Claim it
        <ArrowRight className="size-4" aria-hidden="true" />
      </button>
    </Form>
  );
}
