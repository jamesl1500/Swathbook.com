import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen, Check, CircleAlert } from "lucide-react";
import { Breadcrumbs } from "@/components/marketing/breadcrumbs";
import { ClaimLinkForm } from "@/components/marketing/claim-link-form";
import { CtaBand } from "@/components/marketing/cta-band";
import { FaqList } from "@/components/marketing/faq-list";
import { Photo } from "@/components/marketing/photo";
import { Container, Eyebrow, SectionHeading } from "@/components/marketing/section";
import { JsonLd } from "@/components/seo/json-ld";
import { estimateTakeHome, SWATHBOOK_FEE_LABEL, CARD_PROCESSING } from "@/libs/billing/fees";
import { findGuide } from "@/libs/marketing/guides";
import { pricingTiers } from "@/libs/marketing/content";
import { findDirectoryTrade } from "@/libs/marketing/directory";
import { findTradePage, tradePages } from "@/libs/marketing/trade-pages";
import { featurePath, guidePath, routes, tradeDirectoryPath, tradeLandingPath } from "@/libs/routes";
import { faqJsonLd, pageMetadata } from "@/libs/seo";
import { formatCents, formatDuration } from "@/libs/utils";

type TradePage = NonNullable<ReturnType<typeof findTradePage>>;

export function generateStaticParams() {
  return tradePages.map((page) => ({ trade: page.id }));
}

export async function generateMetadata({ params }: PageProps<"/for/[trade]">): Promise<Metadata> {
  const page = findTradePage((await params).trade);
  if (!page) return { title: "Not found", robots: { index: false, follow: false } };
  return pageMetadata({ title: page.title, description: page.description, path: tradeLandingPath(page.id) });
}

/** Questions every trade page answers, after its own. */
function sharedFaqs(page: TradePage) {
  const plans = pricingTiers
    .filter((tier) => tier.price.startsWith("$"))
    .map((tier) => `${tier.price} a month for ${tier.name}`)
    .join(" or ");
  return [
    {
      question: `What does Swathbook cost for ${page.audience}?`,
      answer: `A 7-day free trial, then ${plans}, plus ${SWATHBOOK_FEE_LABEL} of the payments customers make through your booking page. Tips and cash jobs carry no fee.`,
    },
    {
      question: "How long does setup take?",
      answer: `Most businesses are live in about five minutes. Pick ${page.trade.name.toLowerCase()} at setup and you start from the starter menu on this page, then change anything.`,
    },
  ];
}

export default async function TradeLandingPage({ params }: PageProps<"/for/[trade]">) {
  const page = findTradePage((await params).trade);
  if (!page) notFound();

  const path = tradeLandingPath(page.id);
  const faqs = [...page.faqs, ...sharedFaqs(page)];
  const relatedGuides = page.guides.map(findGuide).filter((guide) => guide !== null);
  const directory = findDirectoryTrade(page.id);
  const otherTrades = tradePages.filter((other) => other.id !== page.id);

  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />

      <section className="relative overflow-hidden border-b border-line">
        <div className="map-grid-light absolute inset-0 opacity-70" aria-hidden="true" />
        <Container className="relative grid grid-cols-[minmax(0,1fr)] items-center gap-12 py-12 sm:py-20 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <div>
            <Breadcrumbs
              crumbs={[
                { name: "Home", path: routes.home },
                { name: "Who it's for", path: routes.industries },
                { name: page.trade.name, path },
              ]}
            />
            <Eyebrow className="mt-6">Swathbook for {page.audience}</Eyebrow>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.04] sm:text-[3.4rem]">{page.headline}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft sm:text-xl">{page.intro}</p>
            <ClaimLinkForm className="mt-8" trade={page.id} />
            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink-soft">
              {["Free for 7 days, no credit card", `Starts with a ${page.trade.name.toLowerCase()} menu`, "No contracts"].map((item) => (
                <li key={item} className="inline-flex items-center gap-1.5">
                  <Check className="size-4 text-brand-500" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <Photo
            name={page.photo}
            priority
            aspect={4 / 3}
            sizes="(min-width: 1024px) 34rem, 100vw"
            className="aspect-[4/3] rounded-[2rem] shadow-lift"
          />
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <SectionHeading eyebrow="Sound familiar?" title={`Where the week goes wrong for ${page.audience}`} />
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {page.pains.map((pain) => (
              <li key={pain.title} className="rounded-[1.5rem] border border-line bg-card p-6">
                <span className="grid size-10 place-items-center rounded-xl bg-clay-soft text-clay">
                  <CircleAlert className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-bold">{pain.title}</h3>
                <p className="mt-1.5 leading-relaxed text-ink-soft">{pain.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-y border-line bg-card py-20">
        <Container>
          <SectionHeading
            eyebrow="How Swathbook fits"
            title={`Built for the way ${page.audience} work`}
            description="One link for booking, deposits and payment, and a planned route for the day. These are the parts that matter most in your trade."
          />
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {page.fit.map((item) => (
              <li key={item.title} className="flex flex-col rounded-[1.5rem] border border-line bg-paper p-6">
                <span className="grid size-10 place-items-center rounded-xl bg-brand-600 text-paper">
                  <Check className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-bold">{item.title}</h3>
                <p className="mt-1.5 flex-1 leading-relaxed text-ink-soft">{item.body}</p>
                {item.feature ? (
                  <Link
                    href={featurePath(item.feature)}
                    className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700"
                  >
                    How {item.title.toLowerCase()} works
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                ) : null}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <StarterMenu page={page} />

      <section className="border-t border-line bg-paper-deep/50 py-20">
        <Container className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div>
            <SectionHeading eyebrow="Questions" title={`${page.trade.name} on Swathbook, answered`} />
            {relatedGuides.length ? (
              <div className="mt-8 rounded-[1.5rem] border border-line bg-card p-6">
                <h3 className="flex items-center gap-2 font-bold">
                  <BookOpen className="size-4 text-brand-600" aria-hidden="true" />
                  Guides for {page.audience}
                </h3>
                <ul className="mt-3 space-y-1">
                  {relatedGuides.map((guide) => (
                    <li key={guide.slug}>
                      <Link href={guidePath(guide.slug)} className="inline-flex min-h-11 items-center font-semibold text-brand-600 hover:text-brand-700 hover:underline">
                        {guide.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
          <FaqList items={faqs} />
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <h2 className="text-2xl font-bold">Swathbook for other trades</h2>
          <ul className="mt-5 flex flex-wrap gap-2">
            {otherTrades.map((other) => (
              <li key={other.id}>
                <Link
                  href={tradeLandingPath(other.id)}
                  className="inline-flex min-h-11 items-center rounded-full border border-line bg-card px-4 text-sm font-semibold hover:border-brand-200 hover:text-brand-700"
                >
                  {findTradePage(other.id)?.trade.name}
                </Link>
              </li>
            ))}
          </ul>
          {directory ? (
            <p className="mt-6 text-ink-soft">
              Looking to hire instead?{" "}
              <Link href={tradeDirectoryPath(directory.id)} className="font-semibold text-brand-600 underline-offset-4 hover:underline">
                Book {directory.heading.toLowerCase()} near you
              </Link>
              .
            </p>
          ) : null}
        </Container>
      </section>

      <CtaBand
        title={`Get your ${page.trade.name.toLowerCase()} booking link`}
        description={`Start from a ${page.trade.name.toLowerCase()} menu, set your deposits and hours, and share your link today.`}
        trade={page.id}
      />
    </>
  );
}

/** The trade's starter menu, with what the owner keeps from each job paid by card. */
function StarterMenu({ page }: { page: TradePage }) {
  const rows = page.trade.sampleServices.map((service) => {
    const priceCents = service.price * 100;
    const depositCents = Math.round((priceCents * service.depositPercent) / 100);
    return { ...service, priceCents, depositCents, takeHome: estimateTakeHome(priceCents, depositCents) };
  });

  return (
    <section className="py-20">
      <Container>
        <SectionHeading
          eyebrow="Your starter menu"
          title="Start from prices that make sense, then make them yours"
          description={`Pick ${page.trade.name.toLowerCase()} at setup and these services are filled in for you. Here's what you'd keep from each, paid by card.`}
        />
        <div className="mt-10 overflow-hidden rounded-[1.5rem] border border-line bg-card" data-allow-overflow>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[36rem] text-left text-[0.95rem]">
              <caption className="sr-only">Starter services for {page.trade.name.toLowerCase()}, with deposit and take-home</caption>
              <thead className="bg-paper-deep/60 text-sm text-ink-soft">
                <tr>
                  <th scope="col" className="px-5 py-3 font-semibold">Service</th>
                  <th scope="col" className="px-5 py-3 font-semibold">Time</th>
                  <th scope="col" className="px-5 py-3 font-semibold">Price</th>
                  <th scope="col" className="px-5 py-3 font-semibold">Deposit at booking</th>
                  <th scope="col" className="px-5 py-3 font-semibold">You keep</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {rows.map((row) => (
                  <tr key={row.name}>
                    <th scope="row" className="px-5 py-4 font-semibold">{row.name}</th>
                    <td className="px-5 py-4 text-ink-soft">{formatDuration(row.durationMinutes)}</td>
                    <td className="px-5 py-4">{row.priceCents > 0 ? formatCents(row.priceCents) : "Free"}</td>
                    <td className="px-5 py-4 text-ink-soft">{row.depositCents > 0 ? `${formatCents(row.depositCents)} (${row.depositPercent}%)` : "None"}</td>
                    <td className="px-5 py-4 font-semibold text-brand-700">{row.priceCents > 0 ? formatCents(row.takeHome.takeHomeCents) : "–"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <p className="mt-4 max-w-3xl text-sm text-ink-soft">
          &ldquo;You keep&rdquo; is the price minus Swathbook&apos;s {SWATHBOOK_FEE_LABEL} and estimated card processing
          ({CARD_PROCESSING.label} per charge, from Stripe). Cash jobs and tips carry no Swathbook fee.{" "}
          <Link href={routes.pricing} className="font-semibold text-brand-600 underline-offset-4 hover:underline">
            See pricing
          </Link>
        </p>
      </Container>
    </section>
  );
}
