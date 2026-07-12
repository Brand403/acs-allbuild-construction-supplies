import {
  ArrowRight,
  BadgeCheck,
  Check,
  ChevronRight,
  Headphones,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { BookingPanel } from "@/components/booking-panel";
import { Kicker } from "@/components/page-sections";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { BOOKING_PATH, BUSINESS, formatPhoneHref } from "@/lib/business-data";
import { SERVICES, accentClasses, type ServiceDef } from "@/lib/services-data";

const TRUST_ITEMS = [
  { icon: BadgeCheck, label: "Licensed engineers", detail: "Professional oversight" },
  { icon: MapPin, label: "Local coverage", detail: "Iloilo, Capiz & Panay" },
  { icon: ShieldCheck, label: "Clear project scope", detail: "Practical, honest quotes" },
  { icon: Headphones, label: "After-sales support", detail: "A local team to call" },
] as const;

export function ServiceDetail({ service }: { service: ServiceDef }) {
  const colors = accentClasses(service.accent);
  const Icon = service.icon;
  const others = SERVICES.filter((item) => item.slug !== service.slug);

  return (
    <>
      <SiteHeader />
      <main id="main">
        <section className="relative isolate flex min-h-screen min-h-[100svh] overflow-hidden bg-zinc-950 text-white">
          <img
            src={service.heroImage.src}
            alt={service.heroImage.alt}
            className="absolute inset-0 -z-20 size-full object-cover"
            loading="eager"
            fetchPriority="high"
          />
          <div className="absolute inset-0 -z-10 bg-black/40" aria-hidden="true" />

          <div className="site-gutter mx-auto flex w-full flex-col justify-end pb-20 pt-40 md:justify-center md:pb-24 md:pt-48">
            <nav
              aria-label="Breadcrumb"
              className="hero-reveal mb-8 flex items-center gap-2 text-xs font-semibold text-white/68"
              data-hero-reveal
            >
              <a href="/services" className="transition hover:text-white">
                Services
              </a>
              <ChevronRight className="size-3.5" aria-hidden="true" />
              <span className="text-white">{service.shortTitle}</span>
            </nav>

            <div className="max-w-3xl">
              <div
                className="hero-reveal hero-reveal-delay-1 mb-5 text-xs font-bold uppercase tracking-[0.16em] text-white/78"
                data-hero-reveal
              >
                Engineering service
              </div>
              <h1
                className="hero-reveal hero-reveal-delay-2 text-balance text-3xl font-semibold leading-[1.05] md:text-4xl lg:text-5xl"
                data-hero-reveal
              >
                {service.title}
              </h1>
              <p
                className="hero-reveal hero-reveal-delay-3 mt-6 max-w-2xl text-pretty text-base leading-7 text-white/76 md:text-lg md:leading-8"
                data-hero-reveal
              >
                {service.overview}
              </p>
              <div
                className="hero-reveal hero-reveal-delay-4 mt-8 flex flex-col gap-3 sm:flex-row"
                data-hero-reveal
              >
                <a
                  href={BOOKING_PATH}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-accent-warm px-6 text-sm font-semibold text-navy shadow-lg shadow-black/20 transition hover:bg-brand hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {service.cta}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
                <a
                  href={formatPhoneHref(BUSINESS.primaryPhone)}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/24 bg-black/20 px-6 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/12 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <Phone className="size-4 text-accent-warm" aria-hidden="true" />
                  Call {BUSINESS.primaryPhone}
                </a>
              </div>
            </div>
          </div>
        </section>

        <section
          id="service-overview"
          className="scroll-mt-32 border-b border-zinc-950/8 bg-white"
          aria-label="Why choose Newgen"
        >
          <div className="site-gutter mx-auto grid w-full grid-cols-2 md:grid-cols-4">
            {TRUST_ITEMS.map(({ icon: TrustIcon, label, detail }, index) => (
              <div
                key={label}
                className={`flex min-h-28 items-center gap-3 py-5 ${index % 2 === 0 ? "pr-4" : "border-l border-zinc-950/8 pl-4"} md:border-l md:px-5 md:first:border-l-0 md:first:pl-0 md:last:pr-0`}
              >
                <TrustIcon className="size-5 shrink-0 text-accent-warm" aria-hidden="true" />
                <div>
                  <div className="text-sm font-semibold text-zinc-950">{label}</div>
                  <div className="mt-1 text-xs leading-5 text-zinc-500">{detail}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="site-gutter bg-paper py-14 md:py-20">
          <div className="mx-auto grid w-full gap-10 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,.98fr)] lg:items-center lg:gap-16">
            <figure className="overflow-hidden rounded-lg bg-zinc-200">
              <img
                src={service.detailImage.src}
                alt={service.detailImage.alt}
                className="aspect-[4/3] size-full object-cover"
                loading="lazy"
              />
            </figure>

            <div>
              <div className={`mb-6 grid size-12 place-items-center rounded-lg ${colors.bg}`}>
                <Icon className={`size-6 ${colors.text}`} aria-hidden="true" />
              </div>
              <Kicker>Built around the real problem</Kicker>
              <h2 className="max-w-xl text-3xl font-semibold leading-tight text-zinc-950 md:text-5xl">
                Engineering that performs after turnover
              </h2>
              <div className="mt-8 divide-y divide-zinc-950/10 border-y border-zinc-950/10">
                <div className="grid gap-2 py-5 sm:grid-cols-[120px_1fr] sm:gap-6">
                  <h3 className="text-sm font-semibold text-zinc-950">The challenge</h3>
                  <p className="text-sm leading-6 text-zinc-600">{service.problem}</p>
                </div>
                <div className="grid gap-2 py-5 sm:grid-cols-[120px_1fr] sm:gap-6">
                  <h3 className="text-sm font-semibold text-zinc-950">Our response</h3>
                  <p className="text-sm leading-6 text-zinc-600">{service.solution}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="site-gutter border-y border-zinc-950/8 bg-white py-14 md:py-20">
          <div className="mx-auto grid w-full gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-16">
            <div>
              <Kicker>Scope of work</Kicker>
              <h2 className="text-3xl font-semibold text-zinc-950 md:text-4xl">What is included</h2>
              <ul className="mt-8 grid border-t border-zinc-950/10 sm:grid-cols-2">
                {service.highlights.map((highlight, index) => (
                  <li
                    key={highlight}
                    className={`flex min-h-20 items-center gap-3 border-b border-zinc-950/10 py-4 text-sm font-medium leading-6 text-zinc-800 ${index % 2 === 0 ? "sm:pr-6" : "sm:border-l sm:pl-6"}`}
                  >
                    <span
                      className={`grid size-7 shrink-0 place-items-center rounded-full ${colors.bg}`}
                    >
                      <Check className={`size-4 ${colors.text}`} aria-hidden="true" />
                    </span>
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>

            <aside className="border-l-2 border-accent-warm bg-zinc-50 p-6 lg:self-start">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-zinc-500">
                Need a defined scope?
              </p>
              <h3 className="mt-3 text-xl font-semibold leading-snug text-zinc-950">
                Start with a free site consultation.
              </h3>
              <p className="mt-3 text-sm leading-6 text-zinc-600">
                We will review the site, explain the practical options, and prepare a clear
                estimate.
              </p>
              <a
                href={BOOKING_PATH}
                className="mt-6 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-zinc-950 px-5 text-sm font-semibold text-white transition hover:bg-brand"
              >
                Get a free estimate <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </aside>
          </div>
        </section>

        <section className="site-gutter bg-zinc-950 py-14 text-white md:py-20">
          <div className="mx-auto w-full">
            <div className="grid gap-5 md:grid-cols-[minmax(0,.72fr)_minmax(0,1.28fr)] md:items-end md:gap-12">
              <div>
                <Kicker variant="dark">How it works</Kicker>
                <h2 className="text-3xl font-semibold leading-tight md:text-5xl">
                  A clear route from assessment to handover
                </h2>
              </div>
              <p className="max-w-2xl text-sm leading-7 text-white/62 md:justify-self-end">
                Each stage has a defined purpose, so you always know what is being checked,
                designed, installed, and tested.
              </p>
            </div>

            <ol className="mt-10 border-t border-white/14 lg:grid lg:grid-cols-5">
              {service.process.map((step, index) => (
                <li
                  key={step.step}
                  className={`relative border-b border-white/14 py-6 lg:border-b-0 lg:px-5 lg:py-8 lg:first:pl-0 ${index > 0 ? "lg:border-l" : ""} ${service.process.length === 4 ? "lg:col-span-1 lg:[&:last-child]:col-span-2" : ""}`}
                >
                  <div className="flex items-start gap-4 lg:block">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full border border-accent-warm/60 text-xs font-bold text-accent-warm">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold lg:mt-5">{step.step}</h3>
                      <p className="mt-2 text-sm leading-6 text-white/60">{step.detail}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="site-gutter bg-paper py-14 md:py-20">
          <div className="mx-auto w-full">
            <BookingPanel service={service.shortTitle.toLowerCase()} />
          </div>
        </section>

        <section className="site-gutter border-t border-zinc-950/8 bg-white py-14 md:py-16">
          <div className="mx-auto w-full">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand">
                  More expertise
                </p>
                <h2 className="mt-2 text-2xl font-semibold text-zinc-950 md:text-3xl">
                  Related services
                </h2>
              </div>
              <a
                href="/services"
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-accent-warm"
              >
                View all services <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-8 grid border-t border-zinc-950/10 md:grid-cols-3">
              {others.map((item, index) => {
                const OtherIcon = item.icon;
                const otherColors = accentClasses(item.accent);
                return (
                  <a
                    key={item.slug}
                    href={item.path}
                    className={`group flex min-h-44 flex-col justify-between border-b border-zinc-950/10 py-6 transition hover:bg-zinc-50 md:px-6 ${index === 0 ? "md:pl-0" : "md:border-l"}`}
                  >
                    <div className="flex items-center justify-between">
                      <OtherIcon className={`size-5 ${otherColors.text}`} aria-hidden="true" />
                      <ArrowRight
                        className="size-4 text-zinc-400 transition group-hover:translate-x-1 group-hover:text-accent-warm"
                        aria-hidden="true"
                      />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-zinc-950">{item.shortTitle}</h3>
                      <p className="mt-2 text-sm leading-6 text-zinc-600">{item.tagline}</p>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        <section className="site-gutter bg-brand py-12 text-white md:py-14">
          <div className="mx-auto flex w-full flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/68">
                Your next step
              </p>
              <h2 className="mt-2 max-w-3xl text-3xl font-semibold leading-tight md:text-4xl">
                Ready to discuss {service.shortTitle.toLowerCase()}?
              </h2>
            </div>
            <a
              href={BOOKING_PATH}
              className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-lg bg-white px-6 text-sm font-semibold text-brand transition hover:bg-zinc-100"
            >
              Book a free consultation <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
