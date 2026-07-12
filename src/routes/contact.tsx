import { createFileRoute, useLocation } from "@tanstack/react-router";
import { useEffect } from "react";
import { ExternalLink } from "lucide-react";
import { LeadForm } from "@/components/lead-form";
import { PageHero } from "@/components/page-hero";
import { Kicker, Section } from "@/components/page-sections";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  BOOKING_PATH,
  BUSINESS,
  CONTACT_METHODS,
  PROFILE_LINKS,
  formatPhoneHref,
} from "@/lib/business-data";
import { getPageHeroImage } from "@/lib/page-hero-data";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Newgen Engineering - Iloilo & Capiz" },
      {
        name: "description",
        content:
          "Call 0962 541 7146 or 0909 886 3869, email newgen.engr@gmail.com, or request a free quote from Newgen Engineering Services.",
      },
      { property: "og:title", content: "Contact Newgen Engineering" },
      { property: "og:description", content: "Get a free estimate from local licensed engineers." },
    ],
  }),
  component: Contact,
});

function Contact() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash !== "book") return;
    requestAnimationFrame(() => {
      document.getElementById("book")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }, [location.hash, location.href]);

  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageHero
          image={getPageHeroImage("contact")}
          eyebrow="Contact Newgen"
          title="Talk directly with a local engineering team."
          description="Share your location and project need. We will help you identify the practical next step and arrange a site assessment when needed."
          actions={[
            { label: "Request a quote", href: BOOKING_PATH },
            {
              label: `Call ${BUSINESS.primaryPhone}`,
              href: formatPhoneHref(BUSINESS.primaryPhone),
              variant: "secondary",
            },
          ]}
        />

        <Section id="contact-options" className="scroll-mt-32">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <Kicker>Contact details</Kicker>
              <h2 className="text-balance text-4xl font-semibold tracking-tight text-zinc-950">
                Call, email, or book the form
              </h2>
              <p className="mt-5 text-pretty leading-relaxed text-zinc-600">
                Newgen serves homes, businesses, farms, and facilities across Iloilo, Capiz, and
                nearby Panay communities.
              </p>

              <div className="mt-8 grid gap-3">
                {CONTACT_METHODS.map((method) => {
                  const Icon = method.icon;
                  const card = (
                    <span className="group flex gap-4 rounded-lg border border-zinc-950/8 bg-white p-4 transition hover:border-brand/25 hover:bg-brand hover:text-white">
                      <span className="grid size-12 shrink-0 place-items-center rounded-full bg-brand/10 text-brand transition group-hover:bg-white/16 group-hover:text-white">
                        <Icon className="size-5" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs font-bold uppercase tracking-[0.16em] text-zinc-400 transition group-hover:text-white/62">
                          {method.label}
                        </span>
                        <span className="mt-1 block font-semibold text-zinc-950 transition group-hover:text-white">
                          {method.value}
                        </span>
                        <span className="mt-1 block text-sm leading-relaxed text-zinc-600 transition group-hover:text-white/72">
                          {method.detail}
                        </span>
                      </span>
                    </span>
                  );
                  return method.href ? (
                    <a key={method.label} href={method.href}>
                      {card}
                    </a>
                  ) : (
                    <div key={method.label}>{card}</div>
                  );
                })}
              </div>

              <div className="mt-8 rounded-lg bg-zinc-950 p-5 text-white">
                <div className="text-sm font-semibold">Find us on</div>
                <div className="mt-4 grid gap-2 sm:grid-cols-2">
                  {PROFILE_LINKS.map((profile) => (
                    <a
                      key={profile.name}
                      href={profile.href}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between rounded-lg bg-white/6 px-4 py-3 text-sm font-semibold text-white/82 hover:bg-white/12"
                    >
                      {profile.label}
                      <ExternalLink className="size-4 text-accent-warm" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <LeadForm title="Request a quote" />
          </div>
        </Section>

        <section className="overflow-hidden">
          <iframe
            title={`${BUSINESS.name} service area map`}
            src={BUSINESS.mapEmbed}
            className="h-[420px] w-full border-0 md:h-[520px]"
            loading="lazy"
          />
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
