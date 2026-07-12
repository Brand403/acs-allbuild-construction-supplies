import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Check, ChevronDown, Phone, Quote, Star } from "lucide-react";
import { FindUs } from "@/components/find-us";
import { PageHero } from "@/components/page-hero";
import { Kicker } from "@/components/page-sections";
import { RecentProjects } from "@/components/recent-projects";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  BOOKING_PATH,
  BUSINESS,
  FAQS,
  PROCESS_STEPS,
  REVIEWS,
  STATS,
  TRUST_POINTS,
  formatPhoneHref,
} from "@/lib/business-data";
import { getPageHeroImage } from "@/lib/page-hero-data";
import { SERVICES, accentClasses } from "@/lib/services-data";

export const Route = createFileRoute("/")({
  component: Index,
});

const LANDING_HERO_IMAGES = [
  {
    src: "/hero/1.webp",
    alt: "Newgen solar array installed on a blue metal roof",
    position: "center 58%",
  },
  {
    src: "/hero/2.webp",
    alt: "Aerial view of a Newgen rooftop solar installation",
    position: "center",
  },
  {
    src: "/hero/3.webp",
    alt: "Newgen solar panels installed on a red residential roof",
    position: "center",
  },
] as const;

function Index() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageHero
          image={getPageHeroImage("home")}
          images={LANDING_HERO_IMAGES}
          eyebrow={`${BUSINESS.shortName} · ${BUSINESS.locationLabel}`}
          title="Engineering stronger homes and businesses across Panay."
          description="Licensed solar, electrical, air-conditioning, and mechanical services designed around real sites, tropical conditions, and long-term support."
          actions={[
            { label: "Get a free estimate", href: BOOKING_PATH },
            { label: "Explore services", href: "#services", variant: "secondary" },
          ]}
        />

        <section
          id="proof"
          className="site-gutter scroll-mt-32 bg-zinc-950 py-12 text-white md:py-16"
        >
          <div className="mx-auto w-full">
            <div className="grid grid-cols-2 border-y border-white/12 lg:grid-cols-4">
              {STATS.map((stat, index) => (
                <div
                  key={stat.label}
                  className={`min-h-28 px-4 py-5 lg:px-6 lg:py-8 ${index % 2 === 1 ? "border-l border-white/12" : ""} ${index > 1 ? "border-t border-white/12 lg:border-t-0" : ""} ${index > 0 ? "lg:border-l lg:border-white/12" : "lg:pl-0"}`}
                >
                  <div className="text-3xl font-semibold text-accent-warm md:text-5xl">
                    {stat.value}
                  </div>
                  <div className="mt-2 text-xs font-semibold leading-5 text-white/56">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {TRUST_POINTS.map((point) => {
                const Icon = point.icon;
                return (
                  <div key={point.title} className="flex gap-4 border-l border-accent-warm pl-4">
                    <Icon className="mt-0.5 size-5 shrink-0 text-accent-warm" aria-hidden="true" />
                    <div>
                      <h2 className="text-base font-semibold">{point.title}</h2>
                      <p className="mt-2 text-sm leading-6 text-white/58">{point.copy}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <FindUs />

        <section id="services" className="site-gutter scroll-mt-32 bg-white py-14 md:py-20">
          <div className="mx-auto w-full">
            <div className="grid gap-5 border-b border-zinc-950/10 pb-8 md:grid-cols-[1fr_auto] md:items-end">
              <div>
                <Kicker>Core services</Kicker>
                <h2 className="max-w-3xl text-3xl font-semibold leading-tight text-zinc-950 md:text-5xl">
                  One team for the systems your property depends on.
                </h2>
              </div>
              <a
                href="/services"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-accent-warm"
              >
                View all services <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </div>

            <div className="grid md:grid-cols-2">
              {SERVICES.map((service, index) => {
                const Icon = service.icon;
                const colors = accentClasses(service.accent);
                return (
                  <a
                    key={service.slug}
                    href={service.path}
                    className={`group grid min-h-60 gap-6 border-b border-zinc-950/10 py-8 transition hover:bg-zinc-50 md:grid-cols-[48px_1fr] md:px-8 ${index % 2 === 0 ? "md:border-r md:pl-0" : "md:pr-0"}`}
                  >
                    <span className={`grid size-11 place-items-center rounded-lg ${colors.bg}`}>
                      <Icon className={`size-5 ${colors.text}`} aria-hidden="true" />
                    </span>
                    <span className="flex flex-col">
                      <span className="text-xs font-bold text-zinc-400">0{index + 1}</span>
                      <span className="mt-3 text-xl font-semibold text-zinc-950">
                        {service.shortTitle}
                      </span>
                      <span className="mt-3 max-w-md text-sm leading-6 text-zinc-600">
                        {service.tagline}
                      </span>
                      <span className="mt-auto pt-5 text-sm font-semibold text-brand">
                        View service
                        <ArrowRight className="ml-2 inline size-4 transition group-hover:translate-x-1" />
                      </span>
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        <section className="site-gutter bg-paper py-14 md:py-20">
          <div className="mx-auto grid w-full gap-10 lg:grid-cols-[minmax(0,.95fr)_minmax(0,1.05fr)] lg:items-center lg:gap-16">
            <figure className="overflow-hidden rounded-lg bg-zinc-200">
              <img
                src="/assets/pages/about-team-facebook.webp"
                alt="Newgen Engineering Services team working together on site"
                className="aspect-[4/3] size-full object-cover"
                loading="lazy"
              />
            </figure>
            <div>
              <Kicker>Why Newgen</Kicker>
              <h2 className="text-3xl font-semibold leading-tight text-zinc-950 md:text-5xl">
                Local response backed by engineering accountability.
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-600">
                We plan around the real load, site conditions, safety requirements, and the people
                who will maintain the system after turnover.
              </p>
              <div className="mt-8 border-t border-zinc-950/10">
                {[
                  "Licensed engineering oversight",
                  "Clear scope and practical recommendations",
                  "Traceable, serviceable materials",
                  "Local support after project turnover",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex min-h-16 items-center gap-3 border-b border-zinc-950/10 py-3 text-sm font-semibold text-zinc-800"
                  >
                    <span className="grid size-7 place-items-center rounded-full bg-brand/8 text-brand">
                      <Check className="size-4" aria-hidden="true" />
                    </span>
                    {item}
                  </div>
                ))}
              </div>
              <a
                href="/about"
                className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-lg bg-zinc-950 px-5 text-sm font-semibold text-white transition hover:bg-brand"
              >
                About Newgen <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <RecentProjects />

        <section className="site-gutter bg-zinc-950 py-14 text-white md:py-20">
          <div className="mx-auto w-full">
            <div className="grid gap-5 md:grid-cols-[.8fr_1.2fr] md:items-end md:gap-12">
              <div>
                <Kicker variant="dark">How it works</Kicker>
                <h2 className="text-3xl font-semibold leading-tight md:text-5xl">
                  Clear decisions from first visit to handover.
                </h2>
              </div>
              <p className="max-w-2xl text-sm leading-7 text-white/58 md:justify-self-end">
                A compact process keeps scope, safety, and expectations visible before work starts.
              </p>
            </div>

            <ol className="mt-10 border-t border-white/14 md:grid md:grid-cols-3">
              {PROCESS_STEPS.map((step, index) => {
                const Icon = step.icon;
                return (
                  <li
                    key={step.title}
                    className={`border-b border-white/14 py-7 md:border-b-0 md:px-7 ${index > 0 ? "md:border-l" : "md:pl-0"}`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="grid size-10 place-items-center rounded-full border border-accent-warm/60 text-accent-warm">
                        <Icon className="size-4" aria-hidden="true" />
                      </span>
                      <span className="text-sm font-bold text-white/72">0{index + 1}</span>
                    </div>
                    <h3 className="mt-5 text-xl font-semibold">{step.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-white/58">{step.copy}</p>
                  </li>
                );
              })}
            </ol>

            <div className="mt-12 grid gap-px overflow-hidden rounded-lg bg-white/12 md:grid-cols-3">
              {REVIEWS.slice(0, 3).map((review) => (
                <figure key={review.name} className="flex min-h-64 flex-col bg-zinc-900 p-6">
                  <div className="flex items-center justify-between">
                    <Quote className="size-5 text-accent-warm" aria-hidden="true" />
                    <div className="flex text-accent-warm" aria-label="5 out of 5 stars">
                      {Array.from({ length: 5 }).map((_, index) => (
                        <Star key={index} className="size-3.5 fill-current" aria-hidden="true" />
                      ))}
                    </div>
                  </div>
                  <blockquote className="mt-6 flex-1 text-sm leading-6 text-white/72">
                    “{review.quote}”
                  </blockquote>
                  <figcaption className="mt-6 border-t border-white/10 pt-4">
                    <div className="text-sm font-semibold">{review.name}</div>
                    <div className="mt-1 text-sm text-white/72">{review.role}</div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="site-gutter bg-white py-14 md:py-20">
          <div className="mx-auto grid w-full gap-10 lg:grid-cols-[.72fr_1.28fr] lg:gap-16">
            <div>
              <Kicker>Frequently asked</Kicker>
              <h2 className="text-3xl font-semibold leading-tight text-zinc-950 md:text-5xl">
                Straight answers before you book.
              </h2>
              <p className="mt-5 max-w-md text-sm leading-7 text-zinc-600">
                Start here for the practical details. We can clarify site-specific questions during
                your free consultation.
              </p>
            </div>

            <div className="border-t border-zinc-950/12">
              {FAQS.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <div key={faq.question} className="border-b border-zinc-950/12">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? -1 : index)}
                      className="flex min-h-20 w-full items-center justify-between gap-6 py-5 text-left"
                    >
                      <span className="flex items-start gap-4">
                        <span className="pt-1 text-xs font-bold text-brand">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="font-semibold leading-6 text-zinc-950">
                          {faq.question}
                        </span>
                      </span>
                      <ChevronDown
                        className={`size-5 shrink-0 text-zinc-400 transition ${isOpen ? "rotate-180 text-brand" : ""}`}
                        aria-hidden="true"
                      />
                    </button>
                    <div
                      className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                    >
                      <div className="overflow-hidden">
                        <p className="pb-6 pl-10 pr-8 text-sm leading-7 text-zinc-600">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="site-gutter bg-brand py-12 text-white md:py-14">
          <div className="mx-auto flex w-full flex-col gap-7 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/64">
                Start with a conversation
              </p>
              <h2 className="mt-3 max-w-3xl text-3xl font-semibold leading-tight md:text-4xl">
                Get a practical recommendation before you commit.
              </h2>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={BOOKING_PATH}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-white px-6 text-sm font-semibold text-brand transition hover:bg-zinc-100"
              >
                Get a free estimate <ArrowRight className="size-4" aria-hidden="true" />
              </a>
              <a
                href={formatPhoneHref(BUSINESS.primaryPhone)}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/24 px-6 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <Phone className="size-4" aria-hidden="true" />
                {BUSINESS.primaryPhone}
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
