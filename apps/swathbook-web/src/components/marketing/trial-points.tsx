import { Check } from "lucide-react";
import { cn } from "@/libs/utils";

/** The three things that make starting easy, under every claim form. */
export function TrialPoints({ className, tone = "light", items = ["7-day free trial", "No credit card", "Cancel anytime"] }: { className?: string; tone?: "light" | "dark"; items?: string[] }) {
  return (
    <ul className={cn("flex flex-wrap gap-x-5 gap-y-2 text-sm", className)}>
      {items.map((item) => (
        <li key={item} className="inline-flex items-center gap-1.5">
          <Check className={cn("size-4", tone === "dark" ? "text-sky" : "text-brand-500")} aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  );
}
