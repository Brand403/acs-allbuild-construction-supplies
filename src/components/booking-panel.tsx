import { ArrowRight, Phone } from "lucide-react";
import {
  BOOKING_PATH,
  BUSINESS,
  CONSULTATION_PROMISES,
  formatPhoneHref,
} from "@/lib/business-data";
import { Kicker } from "@/components/page-sections";

export function BookingPanel({
  service = "engineering",
  compact = false,
}: {
  service?: string;
  compact?: boolean;
}) {
  return (
    <div className={`rounded-lg bg-zinc-950 text-white ${compact ? "p-6" : "p-6 md:p-10 lg:p-12"}`}>
      <Kicker variant="dark">Free consultation</Kicker>
      <h2
        className={
          compact
            ? "text-balance text-2xl font-semibold leading-tight"
            : "text-balance text-3xl font-semibold leading-tight tracking-tight md:text-5xl"
        }
      >
        Book a free {service} consultation
      </h2>
      <p className="mt-4 text-pretty text-sm leading-relaxed text-white/68 md:text-base">
        Free inspection and an honest, negotiable quote. No fix, no pay - zero obligation.
      </p>
      <div className="mt-6 flex flex-wrap gap-2">
        {CONSULTATION_PROMISES.map((promise) => (
          <span
            key={promise}
            className="rounded-full border border-white/10 bg-white/6 px-3 py-1.5 text-xs font-semibold text-white/78"
          >
            {promise}
          </span>
        ))}
      </div>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <a
          href={BOOKING_PATH}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-accent-warm px-5 text-sm font-semibold text-navy transition hover:bg-brand hover:text-white"
        >
          Book now <ArrowRight className="size-4" />
        </a>
        <a
          href={formatPhoneHref(BUSINESS.primaryPhone)}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/12 bg-white/8 px-5 text-sm font-semibold text-white transition hover:bg-white/14"
        >
          <Phone className="size-4 text-accent-warm" />
          Call {BUSINESS.primaryPhone}
        </a>
      </div>
    </div>
  );
}
