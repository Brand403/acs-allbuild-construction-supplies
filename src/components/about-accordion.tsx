import { useId, useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { ABOUT_ITEMS, BOOKING_PATH } from "@/lib/business-data";
import { Kicker } from "@/components/page-sections";

export function AboutAccordion({
  items = ABOUT_ITEMS,
}: {
  items?: readonly { title: string; copy: string }[];
}) {
  const [openIndex, setOpenIndex] = useState(0);
  const baseId = useId();

  return (
    <div className="divide-y divide-zinc-950/8">
      {items.map((item, index) => {
        const open = openIndex === index;
        const panelId = `${baseId}-panel-${index}`;
        return (
          <div key={item.title}>
            <button
              type="button"
              aria-expanded={open}
              aria-controls={panelId}
              onClick={() => setOpenIndex(open ? -1 : index)}
              className="flex w-full items-center gap-4 py-5 text-left"
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-zinc-950 text-xs font-bold text-white">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="min-w-0 flex-1 text-base font-semibold text-zinc-950">
                {item.title}
              </span>
              <CheckCircle2
                className={`size-5 shrink-0 transition ${
                  open ? "fill-accent-warm text-navy" : "text-zinc-300"
                }`}
              />
            </button>
            <div
              id={panelId}
              className={`grid transition-all duration-300 ease-out ${
                open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="pb-5 pl-13 text-pretty text-sm leading-relaxed text-zinc-600 md:pl-13">
                  {item.copy}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function AboutPanel({
  kicker = "About us",
  title = "Local engineers for practical solar, electrical, and mechanical work.",
  copy = "Newgen is a Panay-based engineering team serving homeowners, businesses, and facilities that need safe installations, traceable materials, and responsive local support.",
  secondaryHref = "/about",
  secondaryLabel = "About us",
}: {
  kicker?: string;
  title?: string;
  copy?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <div className="grid overflow-hidden rounded-lg border border-zinc-950/8 bg-white shadow-sm lg:grid-cols-2">
      <div className="relative min-h-[320px]">
        <img
          src="/assets/pages/about-team-facebook.webp"
          alt="Newgen Engineering Services team working together on site"
          className="absolute inset-0 h-full w-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-zinc-950/25" aria-hidden="true" />
      </div>
      <div className="p-6 md:p-10 lg:p-12">
        <Kicker>{kicker}</Kicker>
        <h2 className="text-balance text-3xl font-semibold leading-tight tracking-tight text-zinc-950 md:text-4xl">
          {title}
        </h2>
        <p className="mt-5 text-pretty text-sm leading-relaxed text-zinc-600 md:text-base">
          {copy}
        </p>
        <div className="mt-6">
          <AboutAccordion />
        </div>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href={BOOKING_PATH}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-accent-warm px-5 text-sm font-semibold text-navy transition hover:bg-brand hover:text-white"
          >
            Get a free estimate <ArrowRight className="size-4" />
          </a>
          <a
            href={secondaryHref}
            className="inline-flex min-h-11 items-center justify-center rounded-full border border-zinc-950/10 bg-white px-5 text-sm font-semibold text-zinc-950 transition hover:border-brand/30 hover:text-brand"
          >
            {secondaryLabel}
          </a>
        </div>
      </div>
    </div>
  );
}
