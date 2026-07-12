import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Compass, HardHat, MapPin, ShieldCheck } from "lucide-react";
import { AboutPanel } from "@/components/about-accordion";
import { BookingPanel } from "@/components/booking-panel";
import { PageHero } from "@/components/page-hero";
import { FinalCTA, Kicker, Section } from "@/components/page-sections";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { BUSINESS, SERVICE_AREAS, TRUST_POINTS } from "@/lib/business-data";
import { getPageHeroImage } from "@/lib/page-hero-data";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Newgen Engineering - Licensed Engineers in Iloilo & Capiz" },
      {
        name: "description",
        content:
          "Newgen Engineering Services is a Panay-based firm of licensed engineers delivering solar, electrical, aircon, and mechanical work across Iloilo and Capiz.",
      },
      { property: "og:title", content: "About Newgen Engineering Services" },
      {
        property: "og:description",
        content: "Meet the local engineers behind Newgen Engineering Services.",
      },
    ],
  }),
  component: About,
});

function About() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageHero
          image={getPageHeroImage("about")}
          eyebrow="About Newgen"
          title="Engineering decisions grounded in the real site."
          description="We combine licensed technical oversight, practical field experience, and local support to deliver systems that remain safe, efficient, and serviceable."
          actions={[
            { label: "Why choose Newgen", href: "#why-choose-us" },
            { label: "Start a project", href: "/contact#book", variant: "secondary" },
          ]}
        />

        <Section id="about-intro" className="scroll-mt-32">
          <AboutPanel
            title="Engineering Beyond Expectation means accountable local work."
            copy="We built Newgen for clients who want safe installations, clear recommendations, and real support after turnover. Our team understands the local grid, the local weather, and the realities of building across Panay."
            secondaryHref="/service-area"
            secondaryLabel="Service area"
          />
        </Section>

        <Section id="why-choose-us" className="bg-white scroll-mt-36">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div className="lg:sticky lg:top-36">
              <Kicker>Why choose us</Kicker>
              <h2 className="text-balance text-4xl font-semibold tracking-tight text-zinc-950 md:text-5xl">
                Local presence with engineering accountability
              </h2>
              <p className="mt-5 text-pretty leading-relaxed text-zinc-600">
                Newgen combines the responsiveness of a local contractor with the discipline of an
                engineering-led firm.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                {
                  title: "Licensed team",
                  copy: "Electrical and mechanical work is scoped with professional oversight.",
                  icon: HardHat,
                },
                {
                  title: "Local to Panay",
                  copy: "Operational coverage from Iloilo and Capiz keeps response times practical.",
                  icon: MapPin,
                },
                {
                  title: "Traceable materials",
                  copy: "Major components are selected for warranty support and maintainability.",
                  icon: ShieldCheck,
                },
                {
                  title: "Clear handover",
                  copy: "Testing, walkthroughs, and documentation are part of the closeout.",
                  icon: CheckCircle2,
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-lg border border-zinc-950/8 bg-zinc-50 p-6"
                  >
                    <div className="grid size-12 place-items-center rounded-lg bg-brand/10 text-brand">
                      <Icon className="size-6" />
                    </div>
                    <h3 className="mt-6 text-xl font-semibold text-zinc-950">{item.title}</h3>
                    <p className="mt-2 text-pretty text-sm leading-relaxed text-zinc-600">
                      {item.copy}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </Section>

        <Section id="mission-vision" className="scroll-mt-36">
          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-lg bg-zinc-950 p-8 text-white md:p-10">
              <Kicker variant="dark">Mission</Kicker>
              <h2 className="text-3xl font-semibold tracking-tight">
                Make proper engineering easier to access.
              </h2>
              <p className="mt-4 text-pretty leading-relaxed text-white/64">
                We help clients choose solar, electrical, aircon, and mechanical solutions that are
                correctly sized, safely installed, and realistic for local conditions.
              </p>
            </div>
            <div className="rounded-lg border border-zinc-950/8 bg-white p-8 md:p-10">
              <Kicker>Vision</Kicker>
              <h2 className="text-3xl font-semibold tracking-tight text-zinc-950">
                Safer, cleaner, more reliable systems across Panay.
              </h2>
              <p className="mt-4 text-pretty leading-relaxed text-zinc-600">
                We want more homes and businesses to benefit from efficient energy, safe wiring, and
                equipment that can be maintained long after installation day.
              </p>
            </div>
          </div>
        </Section>

        <Section id="trusted" className="bg-white scroll-mt-36">
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
            <div>
              <Kicker>Trusted & accountable</Kicker>
              <h2 className="text-balance text-4xl font-semibold tracking-tight text-zinc-950 md:text-5xl">
                Built for the communities we serve
              </h2>
              <p className="mt-5 text-pretty leading-relaxed text-zinc-600">
                With work centered around {BUSINESS.address}, Newgen stays close enough to support
                projects after turnover.
              </p>
              <div className="mt-8 grid gap-3">
                {TRUST_POINTS.map((point) => {
                  const Icon = point.icon;
                  return (
                    <div
                      key={point.title}
                      className="flex gap-4 rounded-lg border border-zinc-950/8 bg-zinc-50 p-4"
                    >
                      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-brand shadow-sm">
                        <Icon className="size-5" />
                      </span>
                      <span>
                        <span className="block font-semibold text-zinc-950">{point.title}</span>
                        <span className="mt-1 block text-sm leading-relaxed text-zinc-600">
                          {point.copy}
                        </span>
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="rounded-lg border border-zinc-950/8 bg-zinc-50 p-6">
              <div className="flex items-center gap-3">
                <Compass className="size-6 text-accent-warm" />
                <h3 className="text-xl font-semibold text-zinc-950">Regular coverage</h3>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {SERVICE_AREAS.slice(0, 18).map((area) => (
                  <span
                    key={area}
                    className="min-w-0 max-w-full truncate rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-zinc-600 ring-1 ring-zinc-950/8"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Section>

        <Section>
          <BookingPanel service="project" />
        </Section>

        <FinalCTA
          title="Ready to work with local engineers?"
          description="Tell us what you are planning and get a clear, no-obligation recommendation from Newgen."
        />
      </main>
      <SiteFooter />
    </>
  );
}
