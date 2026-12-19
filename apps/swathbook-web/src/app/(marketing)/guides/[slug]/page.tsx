import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Calculator, Clock } from "lucide-react";
import { Breadcrumbs } from "@/components/marketing/breadcrumbs";
import { ClaimLinkForm } from "@/components/marketing/claim-link-form";
import { Photo } from "@/components/marketing/photo";
import { Container, Eyebrow } from "@/components/marketing/section";
import { JsonLd } from "@/components/seo/json-ld";
import { siteConfig } from "@/libs/globals/site";
import { featurePages } from "@/libs/marketing/feature-pages";
import { findGuide, guides, type Guide } from "@/libs/marketing/guides";
import { photoUrl, photos } from "@/libs/marketing/photos";
import { tradePages } from "@/libs/marketing/trade-pages";
import { featurePath, guidePath, routes, tradeLandingPath } from "@/libs/routes";
import { pageMetadata } from "@/libs/seo";
import { slugify } from "@/libs/utils";

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: PageProps<"/guides/[slug]">): Promise<Metadata> {
  const guide = findGuide((await params).slug);
  if (!guide) return { title: "Not found", robots: { index: false, follow: false } };
  const base = pageMetadata({ title: guide.title, description: guide.description, path: guidePath(guide.slug) });
  return {
    ...base,
    openGraph: { ...base.openGraph, type: "article", publishedTime: guide.published, modifiedTime: guide.updated },
  };
}

function articleJsonLd(guide: Guide) {
  const url = `${siteConfig.url}${guidePath(guide.slug)}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.headline,
    description: guide.description,
    image: photoUrl(photos[guide.photo], { width: 1200, aspect: 1200 / 630 }),
    datePublished: guide.published,
    dateModified: guide.updated,
    mainEntityOfPage: url,
    url,
    author: { "@id": `${siteConfig.url}/#organization` },
    publisher: { "@id": `${siteConfig.url}/#organization` },
  };
}

export default async function GuidePage({ params }: PageProps<"/guides/[slug]">) {
  const guide = findGuide((await params).slug);
  if (!guide) notFound();

  const path = guidePath(guide.slug);
  const others = guides.filter((other) => other.slug !== guide.slug);
  const tradesForGuide = tradePages.filter((page) => page.guides.includes(guide.slug)).slice(0, 6);
  const featuresForGuide = featurePages.filter((page) => page.guides.includes(guide.slug)).slice(0, 4);

  return (
    <>
      <JsonLd data={articleJsonLd(guide)} />
      <article>
        <header className="border-b border-line bg-paper-deep/50">
          <Container className="max-w-4xl py-12 sm:py-16">
            <Breadcrumbs
              crumbs={[
                { name: "Home", path: routes.home },
                { name: "Guides", path: routes.guides },
                { name: guide.title, path },
              ]}
            />
            <Eyebrow className="mt-6">Guide</Eyebrow>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.05] sm:text-5xl">{guide.headline}</h1>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft sm:text-xl">{guide.description}</p>
            <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink-soft">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="size-4" aria-hidden="true" />
                {guide.minutes} min read
              </span>
              <span>
                Updated{" "}
                <time dateTime={guide.updated}>
                  {new Date(`${guide.updated}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" })}
                </time>
              </span>
            </p>
          </Container>
        </header>

        <Container className="max-w-4xl py-12">
          <Photo name={guide.photo} priority aspect={16 / 9} sizes="(min-width: 896px) 56rem, 100vw" className="aspect-video rounded-[1.75rem]" />

          <aside aria-labelledby="takeaways" className="mt-10 rounded-[1.5rem] border border-brand-200 bg-brand-50 p-6 sm:p-8">
            <h2 id="takeaways" className="text-xl font-bold">
              The short version
            </h2>
            <ul className="mt-4 space-y-3">
              {guide.keyTakeaways.map((point) => (
                <li key={point} className="flex gap-3 leading-relaxed">
                  <span className="mt-2 size-2 shrink-0 rounded-full bg-sun" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </aside>

          <nav aria-label="In this guide" className="mt-10">
            <p className="label-tag text-ink-faint">In this guide</p>
            <ol className="mt-3 grid gap-1 sm:grid-cols-2">
              {guide.sections.map((section, index) => (
                <li key={section.heading}>
                  <a href={`#${slugify(section.heading)}`} className="inline-flex min-h-11 items-center gap-2 font-semibold text-brand-600 hover:underline">
                    <span className="text-ink-faint">{index + 1}.</span>
                    {section.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="mt-6 max-w-3xl">
            {guide.sections.map((section) => (
              <section key={section.heading} id={slugify(section.heading)} className="scroll-mt-24 pt-10">
                <h2 className="text-2xl font-bold sm:text-3xl">{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="mt-4 text-lg leading-relaxed text-ink-soft">
                    {paragraph}
                  </p>
                ))}
                {section.list ? (
                  <ul className="mt-4 space-y-2.5">
                    {section.list.map((item) => (
                      <li key={item} className="flex gap-3 text-lg leading-relaxed">
                        <span className="mt-3 size-1.5 shrink-0 rounded-full bg-brand-500" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>

          <div className="mt-14 rounded-[2rem] bg-brand-700 p-7 text-paper sm:p-10">
            <h2 className="text-2xl font-bold sm:text-3xl">{guide.cta.title}</h2>
            <p className="mt-3 max-w-xl text-paper/85">{guide.cta.body} Try it free for 7 days.</p>
            <ClaimLinkForm placement="cta" tone="dark" id="guide-claim-slug" className="mt-6" />
          </div>
        </Container>
      </article>

      <section className="border-t border-line bg-card py-16">
        <Container className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold">Keep reading</h2>
            <ul className="mt-4 space-y-1">
              {others.map((other) => (
                <li key={other.slug}>
                  <Link href={guidePath(other.slug)} className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-brand-600 hover:underline">
                    {other.headline}
                    <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
                  </Link>
                </li>
              ))}
              <li>
                <Link href={routes.noShowCalculator} className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-brand-600 hover:underline">
                  <Calculator className="size-4 shrink-0" aria-hidden="true" />
                  No-show cost calculator
                </Link>
              </li>
            </ul>
          </div>
          {tradesForGuide.length ? (
            <div>
              <h2 className="text-2xl font-bold">Swathbook by trade</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {tradesForGuide.map((page) => (
                  <li key={page.id}>
                    <Link
                      href={tradeLandingPath(page.id)}
                      className="inline-flex min-h-11 items-center rounded-full border border-line bg-paper px-4 text-sm font-semibold hover:border-brand-200 hover:text-brand-700"
                    >
                      For {page.audience}
                    </Link>
                  </li>
                ))}
              </ul>
              {featuresForGuide.length ? (
                <>
                  <h2 className="mt-8 text-2xl font-bold">Put it to work</h2>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {featuresForGuide.map((page) => (
                      <li key={page.slug}>
                        <Link
                          href={featurePath(page.slug)}
                          className="inline-flex min-h-11 items-center rounded-full border border-line bg-paper px-4 text-sm font-semibold hover:border-brand-200 hover:text-brand-700"
                        >
                          {page.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              ) : null}
            </div>
          ) : null}
        </Container>
      </section>
    </>
  );
}
