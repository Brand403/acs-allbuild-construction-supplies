import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Star } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { FinalCTA, Kicker, Section } from "@/components/page-sections";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { BOOKING_PATH, PROFILE_LINKS, REVIEW_SUMMARY, REVIEWS } from "@/lib/business-data";
import { getPageHeroImage } from "@/lib/page-hero-data";

export const Route = createFileRoute("/reviews")({
  head: () => ({
    meta: [
      { title: "Client Reviews - Newgen Engineering Services" },
      {
        name: "description",
        content:
          "Reviews from Newgen solar, aircon, and electrical clients across Iloilo and Capiz.",
      },
      { property: "og:title", content: "Client Reviews - Newgen Engineering" },
      { property: "og:description", content: "Trusted by families and businesses across Panay." },
    ],
  }),
  component: Reviews,
});

function Reviews() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageHero
          image={getPageHeroImage("reviews")}
          eyebrow="Client experience"
          title="Careful work earns lasting trust."
          description="See how Newgen clients describe the communication, installation quality, and local support behind their solar, electrical, aircon, and mechanical projects."
          actions={[
            { label: "Read client reviews", href: "#client-reviews" },
            { label: "Book a consultation", href: BOOKING_PATH, variant: "secondary" },
          ]}
        >
          <div className="mt-8 inline-flex items-center gap-4 rounded-lg border border-white/18 bg-black/24 px-4 py-3 backdrop-blur-sm">
            <Star className="size-6 fill-accent-warm text-accent-warm" aria-hidden="true" />
            <div className="text-left">
              <div className="text-xl font-semibold">{REVIEW_SUMMARY.rating}</div>
              <div className="text-xs text-white/62">{REVIEW_SUMMARY.count}</div>
            </div>
          </div>
        </PageHero>

        <Section id="client-reviews" className="scroll-mt-32">
          <div className="mb-12 grid gap-6 lg:grid-cols-[1fr_420px] lg:items-end">
            <div>
              <Kicker>Google reviews</Kicker>
              <h2 className="text-balance text-4xl font-semibold tracking-tight text-zinc-950 md:text-5xl">
                Practical work, clear communication, local follow-through
              </h2>
              <p className="mt-5 max-w-2xl text-pretty leading-relaxed text-zinc-600">
                Newgen keeps the same standard across project sizes: engineer-led recommendations,
                careful installation, and support after turnover.
              </p>
            </div>
            <div className="rounded-lg border border-zinc-950/8 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="grid size-16 place-items-center rounded-lg bg-accent-warm/12 text-accent-warm">
                  <Star className="size-8 fill-current" />
                </div>
                <div>
                  <div className="text-4xl font-semibold tracking-tight text-zinc-950">
                    {REVIEW_SUMMARY.rating}
                  </div>
                  <div className="text-sm font-semibold text-zinc-500">{REVIEW_SUMMARY.count}</div>
                </div>
              </div>
              <p className="mt-5 text-sm leading-relaxed text-zinc-600">{REVIEW_SUMMARY.note}</p>
              <a
                href={PROFILE_LINKS[0]?.href}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-accent-warm"
              >
                View Google profile <ArrowRight className="size-4" />
              </a>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {REVIEWS.map((review) => (
              <figure
                key={review.name}
                className="flex flex-col rounded-lg border border-zinc-950/8 bg-white p-6"
              >
                <div className="mb-5 flex items-center justify-between gap-4">
                  <div className="flex gap-0.5 text-accent-warm">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star key={index} className="size-4 fill-current" />
                    ))}
                  </div>
                  <span className="rounded-full bg-brand/8 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-brand">
                    {review.service}
                  </span>
                </div>
                <blockquote className="flex-1 text-pretty text-sm leading-relaxed text-zinc-700">
                  "{review.quote}"
                </blockquote>
                <figcaption className="mt-6 border-t border-zinc-950/8 pt-5">
                  <div className="font-semibold text-zinc-950">{review.name}</div>
                  <div className="text-sm text-zinc-500">{review.role}</div>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-14 rounded-lg bg-zinc-950 p-6 text-white md:p-10">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div>
                <Kicker variant="dark">Next step</Kicker>
                <h2 className="text-3xl font-semibold tracking-tight">
                  Ready to be the next project?
                </h2>
                <p className="mt-3 text-pretty text-white/62">
                  Get a free consultation and site assessment from a Newgen engineer.
                </p>
              </div>
              <a
                href={BOOKING_PATH}
                className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-accent-warm px-6 text-sm font-semibold text-navy hover:bg-brand hover:text-white"
              >
                Book consultation <ArrowRight className="size-4" />
              </a>
            </div>
          </div>
        </Section>

        <FinalCTA title="Ready for careful work?" />
      </main>
      <SiteFooter />
    </>
  );
}
