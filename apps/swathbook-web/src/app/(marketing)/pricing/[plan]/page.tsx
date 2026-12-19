import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { Breadcrumbs } from "@/components/marketing/breadcrumbs";
import { CtaBand } from "@/components/marketing/cta-band";
import { FaqList } from "@/components/marketing/faq-list";
import { PaymentFeeCards } from "@/components/marketing/payment-fee-cards";
import { Container, Eyebrow, SectionHeading } from "@/components/marketing/section";
import { SignupLink } from "@/components/marketing/signup-link";
import { JsonLd } from "@/components/seo/json-ld";
import { buttonStyles } from "@/components/ui/button";
import { findPlanPage, planPages } from "@/libs/marketing/plan-pages";
import { planPath, routes } from "@/libs/routes";
import { faqJsonLd, pageMetadata, planProductJsonLd } from "@/libs/seo";

export function generateStaticParams() {
  return planPages.map((plan) => ({ plan: plan.slug }));
}

export async function generateMetadata({ params }: PageProps<"/pricing/[plan]">): Promise<Metadata> {
  const plan = findPlanPage((await params).plan);
  if (!plan) return { title: "Not found", robots: { index: false, follow: false } };
  return pageMetadata({ title: plan.title, description: plan.description, path: planPath(plan.slug) });
}

export default async function PlanPricingPage({ params }: PageProps<"/pricing/[plan]">) {
  const plan = findPlanPage((await params).plan);
  if (!plan) notFound();

  const product = planProductJsonLd(plan);
  const byAgreement = plan.cta === "Contact sales";
  const otherPlans = planPages.filter((other) => other.slug !== plan.slug);

  return (
    <>
      <JsonLd data={product ? [product, faqJsonLd(plan.faqs)] : faqJsonLd(plan.faqs)} />

      <section className="relative overflow-hidden border-b border-line">
        <div className="map-grid-light absolute inset-0 opacity-70" aria-hidden="true" />
        <Container className="relative grid grid-cols-[minmax(0,1fr)] items-center gap-12 py-12 sm:py-20 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <div>
            <Breadcrumbs
              crumbs={[
                { name: "Home", path: routes.home },
                { name: "Pricing", path: routes.pricing },
                { name: plan.name, path: planPath(plan.slug) },
              ]}
            />
            <Eyebrow className="mt-6">{plan.name} plan</Eyebrow>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.04] sm:text-[3.4rem]">{plan.headline}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft sm:text-xl">{plan.intro}</p>
          </div>

          <div className="rounded-[1.75rem] border border-line bg-card p-7 shadow-lift">
            <h2 className="font-display text-xl font-bold">What&apos;s in {plan.name}</h2>
            <p className="mt-1 text-sm text-ink-soft">{plan.description}</p>
            <p className="mt-6 flex items-baseline gap-2" data-testid="plan-price">
              <span className="font-display text-5xl font-extrabold tracking-tight">{plan.price}</span>
              {plan.cadence ? <span className="text-sm text-ink-faint">{plan.cadence}</span> : null}
            </p>
            <ul className="mt-6 space-y-3 text-[0.95rem]">
              {plan.features.map((feature) => (
                <li key={feature} className="flex gap-2.5">
                  <Check className="mt-0.5 size-4 shrink-0 text-brand-500" aria-hidden="true" />
                  {feature}
                </li>
              ))}
            </ul>
            {byAgreement ? (
              <Link href={routes.contact} className={buttonStyles({ variant: "accent", className: "mt-8 w-full" })}>
                {plan.cta}
              </Link>
            ) : (
              <SignupLink placement="plan" className={buttonStyles({ variant: "accent", className: "mt-8 w-full" })}>
                {plan.cta}
              </SignupLink>
            )}
            <p className="mt-3 text-center text-sm text-ink-faint">
              {byAgreement ? "Priced by agreement." : "USD, billed monthly after a 7-day free trial. No credit card to start."}
            </p>
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <SectionHeading eyebrow="Is it for you?" title={`Choose ${plan.name} when`} />
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {plan.fit.map((item) => (
              <li key={item.title} className="rounded-[1.5rem] border border-line bg-card p-6">
                <h3 className="text-lg font-bold">{item.title}</h3>
                <p className="mt-1.5 leading-relaxed text-ink-soft">{item.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="pb-20" aria-labelledby="fee-heading">
        <Container>
          <h2 id="fee-heading" className="mb-8 text-center text-2xl font-bold sm:text-3xl">
            And when your customers pay
          </h2>
          <PaymentFeeCards />
        </Container>
      </section>

      <section className="border-t border-line bg-paper-deep/50 py-20">
        <Container className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <SectionHeading eyebrow="Questions" title={`About the ${plan.name} plan`} />
          <FaqList items={plan.faqs} />
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <h2 className="text-2xl font-bold">Compare the other plans</h2>
          <ul className="mt-5 flex flex-wrap gap-2">
            {otherPlans.map((other) => (
              <li key={other.slug}>
                <Link
                  href={planPath(other.slug)}
                  className="inline-flex min-h-11 items-center rounded-full border border-line bg-card px-4 text-sm font-semibold hover:border-brand-200 hover:text-brand-700"
                >
                  {other.name}
                  {other.cadence ? `: ${other.price} ${other.cadence}` : ""}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
