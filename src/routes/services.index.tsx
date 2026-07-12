import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { FinalCTA, Kicker, Section } from "@/components/page-sections";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { BOOKING_PATH } from "@/lib/business-data";
import { SERVICES, accentClasses } from "@/lib/services-data";
import { getPageHeroImage } from "@/lib/page-hero-data";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: "Engineering Services - Solar, Aircon, Electrical | Newgen" },
      {
        name: "description",
        content:
          "Solar design and installation, solar and battery supply, aircon installation, and electrical and mechanical services from Newgen.",
      },
      { property: "og:title", content: "Newgen Engineering Services" },
      {
        property: "og:description",
        content: "Licensed engineering services across Iloilo and Capiz.",
      },
    ],
  }),
  component: ServicesHub,
});

function ServicesHub() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageHero
          image={getPageHeroImage("services")}
          eyebrow="Engineering services"
          title="Four core practices. One accountable team."
          description="Solar, air-conditioning, electrical, and mechanical work shaped by licensed engineering judgment and supported locally across Panay."
          actions={[
            { label: "Choose a service", href: "#service-list" },
            { label: "Get a free estimate", href: BOOKING_PATH, variant: "secondary" },
          ]}
        />

        <Section id="service-list" className="scroll-mt-32">
          <div className="mb-10">
            <Kicker>Our services</Kicker>
            <h2 className="text-balance text-4xl font-semibold tracking-tight text-zinc-950 md:text-5xl">
              Choose the right starting point
            </h2>
          </div>
          <div className="grid gap-5">
            {SERVICES.map((service, index) => {
              const colors = accentClasses(service.accent);
              const Icon = service.icon;
              return (
                <a
                  key={service.slug}
                  href={service.path}
                  className="group grid gap-6 rounded-lg border border-zinc-950/8 bg-white p-6 transition hover:border-brand/25 hover:shadow-xl hover:shadow-zinc-950/8 md:grid-cols-[80px_72px_1fr_auto] md:items-center md:p-8"
                >
                  <div className="text-sm font-bold text-zinc-400">0{index + 1}</div>
                  <div className={`grid size-14 place-items-center rounded-lg ${colors.bg}`}>
                    <Icon className={`size-7 ${colors.text}`} />
                  </div>
                  <div>
                    <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">
                      {service.title}
                    </h2>
                    <p className="mt-3 max-w-3xl text-pretty leading-relaxed text-zinc-600">
                      {service.overview}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-brand">
                    View details{" "}
                    <ArrowRight className="size-4 transition group-hover:translate-x-1" />
                  </span>
                </a>
              );
            })}
          </div>

          <div className="mt-12 rounded-lg bg-zinc-950 p-6 text-white md:p-10">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div>
                <Kicker variant="dark">Free consultation</Kicker>
                <h2 className="text-3xl font-semibold tracking-tight">
                  Not sure which service fits?
                </h2>
                <p className="mt-3 max-w-2xl text-pretty text-white/62">
                  Share your site, goal, and timeline. A Newgen engineer will recommend the
                  practical next step.
                </p>
              </div>
              <a
                href={BOOKING_PATH}
                className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-accent-warm px-6 text-sm font-semibold text-navy hover:bg-brand hover:text-white"
              >
                Get a free estimate <ArrowRight className="size-4" />
              </a>
            </div>
          </div>
        </Section>

        <FinalCTA />
      </main>
      <SiteFooter />
    </>
  );
}
