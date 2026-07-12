import { createFileRoute } from "@tanstack/react-router";
import { LeadForm } from "@/components/lead-form";
import { PageHero } from "@/components/page-hero";
import { Kicker, Section } from "@/components/page-sections";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { BUSINESS, TRUST_POINTS, formatPhoneHref } from "@/lib/business-data";
import { getPageHeroImage } from "@/lib/page-hero-data";

export const Route = createFileRoute("/consultation")({
  head: () => ({
    meta: [
      { title: "Get a Free Consultation - Newgen Engineering" },
      {
        name: "description",
        content:
          "Request a free, no-obligation consultation with a Newgen engineer for solar, aircon, electrical, or mechanical work in Iloilo and Capiz.",
      },
      { property: "og:title", content: "Free Consultation - Newgen Engineering" },
      {
        property: "og:description",
        content: "Custom quote and design proposal, tailored to your project.",
      },
    ],
  }),
  component: Consultation,
});

function Consultation() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageHero
          image={getPageHeroImage("consultation")}
          eyebrow="Free consultation"
          title="Start with a clear engineering recommendation."
          description="Tell us what you are planning and get an honest, no-obligation review of the site, scope, and practical options before you commit."
          actions={[
            { label: "Request consultation", href: "#consultation-form" },
            {
              label: `Call ${BUSINESS.primaryPhone}`,
              href: formatPhoneHref(BUSINESS.primaryPhone),
              variant: "secondary",
            },
          ]}
        />
        <Section id="consultation-form" className="scroll-mt-32">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div className="lg:sticky lg:top-36">
              <Kicker>What to expect</Kicker>
              <h2 className="text-balance text-4xl font-semibold tracking-tight text-zinc-950">
                Free inspection, honest quote, zero obligation
              </h2>
              <p className="mt-5 text-pretty leading-relaxed text-zinc-600">
                Tell us about your project. A Newgen engineer will follow up within one business day
                with a tailored recommendation.
              </p>
              <div className="mt-7 grid gap-3">
                {TRUST_POINTS.map((point) => {
                  const Icon = point.icon;
                  return (
                    <div
                      key={point.title}
                      className="flex gap-3 rounded-lg border border-zinc-950/8 bg-white p-4"
                    >
                      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand/10 text-brand">
                        <Icon className="size-5" />
                      </span>
                      <span>
                        <span className="block text-sm font-semibold text-zinc-950">
                          {point.title}
                        </span>
                        <span className="mt-1 block text-sm leading-relaxed text-zinc-600">
                          {point.copy}
                        </span>
                      </span>
                    </div>
                  );
                })}
              </div>
              <div className="mt-7 rounded-lg bg-zinc-950 p-5 text-white">
                <div className="text-xs font-bold uppercase tracking-[0.16em] text-accent-warm">
                  Or call directly
                </div>
                <a
                  href={formatPhoneHref(BUSINESS.primaryPhone)}
                  className="mt-2 block text-3xl font-semibold hover:text-accent-warm"
                >
                  {BUSINESS.primaryPhone}
                </a>
                <div className="mt-1 text-sm text-white/62">{BUSINESS.hours}</div>
              </div>
            </div>
            <LeadForm title="Request your free consultation" submitLabel="Request consultation" />
          </div>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
