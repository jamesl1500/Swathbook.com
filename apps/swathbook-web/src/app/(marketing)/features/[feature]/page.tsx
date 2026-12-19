import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen, Check } from "lucide-react";
import { Breadcrumbs } from "@/components/marketing/breadcrumbs";
import { ClaimLinkForm } from "@/components/marketing/claim-link-form";
import { CtaBand } from "@/components/marketing/cta-band";
import { FaqList } from "@/components/marketing/faq-list";
import { Photo } from "@/components/marketing/photo";
import { PillarVisual } from "@/components/marketing/pillar-visual";
import { Container, Eyebrow, SectionHeading } from "@/components/marketing/section";
import { TrialPoints } from "@/components/marketing/trial-points";
import { JsonLd } from "@/components/seo/json-ld";
import { featurePages, findFeaturePage } from "@/libs/marketing/feature-pages";
import { findGuide } from "@/libs/marketing/guides";
import { findTradePage } from "@/libs/marketing/trade-pages";
import { featurePath, guidePath, routes, tradeLandingPath } from "@/libs/routes";
import { faqJsonLd, pageMetadata } from "@/libs/seo";

export function generateStaticParams() {
  return featurePages.map((page) => ({ feature: page.slug }));
}

export async function generateMetadata({ params }: PageProps<"/features/[feature]">): Promise<Metadata> {
  const page = findFeaturePage((await params).feature);
  if (!page) return { title: "Not found", robots: { index: false, follow: false } };
  return pageMetadata({ title: page.title, description: page.description, path: featurePath(page.slug) });
}

export default async function FeaturePage({ params }: PageProps<"/features/[feature]">) {
  const page = findFeaturePage((await params).feature);
  if (!page) notFound();

  const path = featurePath(page.slug);
  const trades = page.trades.map(findTradePage).filter((trade) => trade !== null);
  const guides = page.guides.map(findGuide).filter((guide) => guide !== null);
  const others = featurePages.filter((other) => other.slug !== page.slug);

  return (
    <>
      <JsonLd data={faqJsonLd(page.faqs)} />

      <section className="relative overflow-hidden border-b border-line">
        <div className="map-grid-light absolute inset-0 opacity-70" aria-hidden="true" />
        <Container className="relative grid grid-cols-[minmax(0,1fr)] items-center gap-12 py-12 sm:py-20 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <div>
            <Breadcrumbs
              crumbs={[
                { name: "Home", path: routes.home },
                { name: "Features", path: routes.features },
                { name: page.name, path },
              ]}
            />
            <Eyebrow className="mt-6">{page.name}</Eyebrow>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.04] sm:text-[3.4rem]">{page.headline}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft sm:text-xl">{page.intro}</p>
            <ClaimLinkForm className="mt-8" />
            <TrialPoints className="mt-5 text-ink-soft" />
          </div>
          {"photo" in page.visual ? (
            <Photo name={page.visual.photo} priority aspect={4 / 3} sizes="(min-width: 1024px) 34rem, 100vw" className="aspect-[4/3] rounded-[2rem] shadow-lift" />
          ) : (
            <div className="flex justify-center">
              <PillarVisual kicker={page.visual.kicker} />
            </div>
          )}
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <SectionHeading eyebrow="How it works" title={`${page.name} in three steps`} />
          <ol className="mt-10 grid gap-5 md:grid-cols-3">
            {page.steps.map((step, index) => (
              <li key={step.title} className="rounded-[1.5rem] border border-line bg-card p-6">
                <span className="font-display text-4xl font-extrabold text-brand-400" aria-hidden="true">
                  {index + 1}
                </span>
                <h3 className="mt-3 text-lg font-bold">{step.title}</h3>
                <p className="mt-1.5 leading-relaxed text-ink-soft">{step.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="border-y border-line bg-card py-20">
        <Container>
          <SectionHeading eyebrow="The details" title="The parts that matter on a busy day" />
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {page.details.map((item) => (
              <li key={item.title} className="rounded-[1.5rem] border border-line bg-paper p-6">
                <span className="grid size-10 place-items-center rounded-xl bg-brand-600 text-paper">
                  <Check className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-bold">{item.title}</h3>
                <p className="mt-1.5 leading-relaxed text-ink-soft">{item.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="py-20">
        <Container className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div>
            <SectionHeading eyebrow="Questions" title={`${page.name}, answered`} />
            <div className="mt-8 rounded-[1.5rem] border border-line bg-card p-6">
              <h3 className="flex items-center gap-2 font-bold">
                <BookOpen className="size-4 text-brand-600" aria-hidden="true" />
                Related guides
              </h3>
              <ul className="mt-3 space-y-1">
                {guides.map((guide) => (
                  <li key={guide.slug}>
                    <Link href={guidePath(guide.slug)} className="inline-flex min-h-11 items-center font-semibold text-brand-600 hover:text-brand-700 hover:underline">
                      {guide.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <FaqList items={page.faqs} />
        </Container>
      </section>

      <section className="border-t border-line bg-paper-deep/50 py-16">
        <Container className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold">Popular with</h2>
            <ul className="mt-4 space-y-1">
              {trades.map((trade) => (
                <li key={trade.id}>
                  <Link href={tradeLandingPath(trade.id)} className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-brand-600 hover:underline">
                    Swathbook for {trade.audience}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-bold">Works together with</h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {others.map((other) => (
                <li key={other.slug}>
                  <Link
                    href={featurePath(other.slug)}
                    className="inline-flex min-h-11 items-center rounded-full border border-line bg-card px-4 text-sm font-semibold hover:border-brand-200 hover:text-brand-700"
                  >
                    {other.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
