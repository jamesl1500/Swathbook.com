import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbJsonLd } from "@/libs/seo";

/**
 * Visible breadcrumb trail plus its BreadcrumbList data, so search results
 * show the path instead of a bare URL. The last crumb is the current page.
 */
export function Breadcrumbs({ crumbs, className }: { crumbs: Array<{ name: string; path: string }>; className?: string }) {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <nav aria-label="Breadcrumb" className={className}>
        <ol className="flex flex-wrap items-center gap-x-1 text-sm text-ink-soft">
          {crumbs.map((crumb, index) => {
            const last = index === crumbs.length - 1;
            return (
              <li key={crumb.path} className="inline-flex items-center gap-1" aria-current={last ? "page" : undefined}>
                {last ? (
                  <span className="font-semibold text-ink">{crumb.name}</span>
                ) : (
                  <>
                    <Link href={crumb.path} className="inline-flex min-h-6 items-center hover:text-ink hover:underline">
                      {crumb.name}
                    </Link>
                    <ChevronRight className="size-3.5" aria-hidden="true" />
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
