import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/marketing/breadcrumbs";
import { CtaBand } from "@/components/marketing/cta-band";
import { FaqList } from "@/components/marketing/faq-list";
import { Container, Eyebrow, SectionHeading } from "@/components/marketing/section";
import { JsonLd } from "@/components/seo/json-ld";
import { siteConfig } from "@/libs/globals/site";
import { guidePath, routes } from "@/libs/routes";
import { faqJsonLd, pageMetadata } from "@/libs/seo";
import { NoShowCalculator } from "./calculator";

export const metadata: Metadata = pageMetadata({
  title: "No-Show Cost Calculator for Service Businesses",
  description:
    "Free calculator: see what no-shows and late cancellations cost your service business each year in lost jobs and wasted driving, and what a deposit would keep.",
  path: routes.noShowCalculator,
});

const faqs = [
  {
    question: "What counts as a no-show?",
    answer: "Any booked job that doesn't happen and can't be refilled in time: the customer isn't home, cancels the same morning, or stops answering.",
  },
  {
    question: "What's a normal no-show rate?",
    answer: "It varies by trade and by how jobs are booked. Jobs booked by phone or text with nothing paid up front tend to have the highest rates. Track a month of your own to get a real number.",
  },
  {
    question: "How much deposit should I ask for?",
    answer: "Match it to what a no-show costs you: none or a small flat amount for short recurring visits, 20 to 25% for typical jobs, and 30 to 50% for long or material-heavy work.",
  },
];

export default function NoShowCalculatorPage() {
  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "No-show cost calculator",
            url: `${siteConfig.url}${routes.noShowCalculator}`,
            applicationCategory: "BusinessApplication",
            operatingSystem: "Any",
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
            publisher: { "@id": `${siteConfig.url}/#organization` },
          },
          faqJsonLd(faqs),
        ]}
      />
      <section className="border-b border-line bg-paper-deep/50">
        <Container className="py-12 sm:py-16">
          <Breadcrumbs
            crumbs={[
              { name: "Home", path: routes.home },
              { name: "Guides", path: routes.guides },
              { name: "No-show calculator", path: routes.noShowCalculator },
            ]}
          />
          <Eyebrow className="mt-6">Free tool</Eyebrow>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-[1.04] sm:text-5xl">What are no-shows costing your business?</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft sm:text-xl">
            Enter a few numbers from a normal week. The total updates as you type, and nothing you enter leaves your browser.
          </p>
        </Container>
      </section>

      <section className="py-14">
        <Container>
          <NoShowCalculator />
          <p className="mt-6 max-w-3xl text-sm text-ink-soft">
            Estimates only. Lost revenue assumes each no-show slot goes unfilled; the deposit figure is what you&apos;d keep
            from those same no-shows.{" "}
            <Link href={guidePath("stop-no-shows-with-deposits")} className="font-semibold text-brand-600 underline-offset-4 hover:underline">
              Read the deposit playbook
            </Link>
          </p>
        </Container>
      </section>

      <section className="border-t border-line bg-card py-20">
        <Container className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div>
            <SectionHeading eyebrow="Questions" title="About no-shows and deposits" />
            <Link
              href={routes.features}
              className="mt-6 inline-flex min-h-11 items-center gap-1.5 font-semibold text-brand-600 hover:text-brand-700"
            >
              How Swathbook takes deposits
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <FaqList items={faqs} />
        </Container>
      </section>

      <CtaBand
        title="Stop paying for no-shows"
        description="Set a deposit on each service and customers pay it when they book. Live in about five minutes."
      />
    </>
  );
}
