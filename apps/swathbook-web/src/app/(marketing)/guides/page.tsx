import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calculator, Clock } from "lucide-react";
import { CtaBand } from "@/components/marketing/cta-band";
import { Photo } from "@/components/marketing/photo";
import { Container, PageHero } from "@/components/marketing/section";
import { JsonLd } from "@/components/seo/json-ld";
import { siteConfig } from "@/libs/globals/site";
import { guides } from "@/libs/marketing/guides";
import { guidePath, routes } from "@/libs/routes";
import { pageMetadata } from "@/libs/seo";

export const metadata: Metadata = pageMetadata({
  title: "Guides for Field Service Business Owners",
  description:
    "Practical guides for mobile and home service businesses: stop no-shows with deposits, plan faster routes and win more bookings from Google. Free, no sign-up.",
  path: routes.guides,
});

export default function GuidesPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Guides for field service business owners",
          url: `${siteConfig.url}${routes.guides}`,
          hasPart: guides.map((guide) => ({ "@type": "Article", headline: guide.headline, url: `${siteConfig.url}${guidePath(guide.slug)}` })),
        }}
      />
      <PageHero
        eyebrow="Guides"
        title="Run a tighter service business"
        description="Short, practical playbooks for owners who drive to their customers. No fluff, no sign-up wall."
      />

      <section className="py-20">
        <Container>
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {guides.map((guide) => (
              <li key={guide.slug}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-line bg-card transition-shadow hover:shadow-card">
                  <Photo name={guide.photo} aspect={16 / 10} credit={false} sizes="(min-width: 1024px) 22rem, (min-width: 768px) 50vw, 100vw" className="aspect-[16/10]" />
                  <div className="flex flex-1 flex-col p-6">
                    <p className="inline-flex items-center gap-1.5 text-sm text-ink-soft">
                      <Clock className="size-4" aria-hidden="true" />
                      {guide.minutes} min read
                    </p>
                    <h2 className="mt-2 text-xl font-bold leading-snug">
                      <Link href={guidePath(guide.slug)} className="after:absolute after:inset-0 group-hover:text-brand-700">
                        {guide.headline}
                      </Link>
                    </h2>
                    <p className="mt-2 flex-1 leading-relaxed text-ink-soft">{guide.description}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600" aria-hidden="true">
                      Read the guide
                      <ArrowRight className="size-4" />
                    </span>
                  </div>
                </article>
              </li>
            ))}
            <li>
              <div className="relative flex h-full flex-col justify-between gap-6 rounded-[1.75rem] bg-brand-700 p-7 text-paper">
                <div>
                  <span className="grid size-11 place-items-center rounded-xl bg-sun text-ink">
                    <Calculator className="size-5" aria-hidden="true" />
                  </span>
                  <h2 className="mt-5 text-xl font-bold leading-snug">What are no-shows costing you?</h2>
                  <p className="mt-2 leading-relaxed text-paper/85">
                    Plug in your jobs, prices and drive time to see the yearly total, and what deposits would win back.
                  </p>
                </div>
                <Link
                  href={routes.noShowCalculator}
                  className="inline-flex min-h-11 items-center gap-1.5 self-start rounded-full bg-paper px-5 text-sm font-semibold text-brand-700 hover:bg-white"
                >
                  Open the calculator
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </li>
          </ul>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
