import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, MapPin } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { FinalCTA, Kicker, Section } from "@/components/page-sections";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { BOOKING_PATH, BUSINESS, SERVICE_AREAS, TRUST_POINTS } from "@/lib/business-data";
import { getPageHeroImage } from "@/lib/page-hero-data";

export const Route = createFileRoute("/service-area")({
  head: () => ({
    meta: [
      { title: "Service Area - Iloilo, Capiz & Panay Island | Newgen Engineering" },
      {
        name: "description",
        content:
          "Newgen serves Iloilo City, Sta. Barbara, Dumarao Capiz, and surrounding municipalities across Panay island. Solar and engineering services near you.",
      },
      { property: "og:title", content: "Newgen Service Area - Panay Island" },
      { property: "og:description", content: "Where Newgen Engineering Services operates." },
    ],
  }),
  component: ServiceArea,
});

function ServiceArea() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageHero
          image={getPageHeroImage("service-area")}
          eyebrow="Iloilo · Capiz · Panay"
          title="Local engineering coverage where your project needs it."
          description="Newgen serves homes, businesses, farms, and facilities from Iloilo and Capiz, with project coverage across Panay and Western Visayas."
          actions={[
            { label: "Check your location", href: BOOKING_PATH },
            { label: "View coverage", href: "#coverage", variant: "secondary" },
          ]}
        />

        <Section id="coverage" className="scroll-mt-32">
          <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
            <aside className="lg:sticky lg:top-36">
              <Kicker>Where we work</Kicker>
              <h2 className="text-balance text-4xl font-semibold tracking-tight text-zinc-950">
                Local teams, practical coverage
              </h2>
              <p className="mt-5 text-pretty leading-relaxed text-zinc-600">
                Newgen is based around {BUSINESS.address}, with regular service routes through
                Iloilo and Capiz and project coverage across Western Visayas.
              </p>
              <div className="mt-6 grid gap-3">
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
            </aside>

            <div className="min-w-0 rounded-lg border border-zinc-950/8 bg-white p-5 md:p-8">
              <div className="flex items-center gap-3">
                <span className="grid size-12 place-items-center rounded-lg bg-accent-warm/12 text-accent-warm">
                  <MapPin className="size-6" />
                </span>
                <div>
                  <h3 className="text-xl font-semibold text-zinc-950">Served communities</h3>
                  <p className="text-sm text-zinc-500">Regular and extended coverage areas.</p>
                </div>
              </div>
              <div className="mt-7 grid min-w-0 grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
                {SERVICE_AREAS.map((area) => (
                  <span
                    key={area}
                    className="min-w-0 truncate rounded-full border border-zinc-950/8 bg-zinc-50 px-3 py-2 text-center text-xs font-semibold text-zinc-700"
                    title={area}
                  >
                    {area}
                  </span>
                ))}
              </div>
              <div className="mt-8 rounded-lg bg-zinc-950 p-5 text-white">
                <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-sm font-semibold text-white">
                      <CheckCircle2 className="size-4 text-accent-warm" />
                      Not sure if we serve your site?
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-white/62">
                      Send your barangay, city, and service need. We will confirm coverage before
                      scheduling.
                    </p>
                  </div>
                  <a
                    href={BOOKING_PATH}
                    className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-accent-warm px-5 text-sm font-semibold text-navy hover:bg-brand hover:text-white"
                  >
                    Check my area <ArrowRight className="size-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Section>

        <section className="overflow-hidden">
          <iframe
            title="Newgen service area map"
            src={BUSINESS.mapEmbed}
            className="h-[420px] w-full border-0 md:h-[520px]"
            loading="lazy"
          />
        </section>

        <FinalCTA
          title="Need an engineer near you?"
          description="Share your location and project details. Newgen will confirm coverage and recommend the next step."
        />
      </main>
      <SiteFooter />
    </>
  );
}
