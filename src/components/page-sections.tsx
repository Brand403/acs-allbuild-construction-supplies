import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { ArrowRight, Phone } from "lucide-react";
import { BOOKING_PATH, BUSINESS, formatPhoneHref } from "@/lib/business-data";

export function Kicker({
  children,
  variant = "light",
}: {
  children: ReactNode;
  variant?: "light" | "dark";
}) {
  return (
    <div className="mb-4 inline-flex items-center gap-3" data-reveal>
      <span className="h-8 w-px bg-accent-warm" aria-hidden="true" />
      <span
        className={
          variant === "dark"
            ? "text-xs font-bold uppercase tracking-[0.16em] text-white/85"
            : "text-xs font-bold uppercase tracking-[0.16em] text-zinc-700"
        }
      >
        {children}
      </span>
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
  dark = false,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  dark?: boolean;
}) {
  return (
    <section
      className={
        dark
          ? "site-gutter relative overflow-hidden bg-zinc-950 pb-16 pt-32 text-white"
          : "site-gutter relative overflow-hidden border-b border-zinc-950/5 bg-paper pb-16 pt-32"
      }
    >
      <div className="mx-auto w-full">
        {eyebrow && <Kicker variant={dark ? "dark" : "light"}>{eyebrow}</Kicker>}
        <h1 className="max-w-4xl text-balance text-4xl font-semibold leading-[1.04] tracking-tight md:text-6xl">
          {title}
        </h1>
        {description && (
          <p
            className={
              dark
                ? "mt-6 max-w-2xl text-pretty text-base leading-relaxed text-white/68 md:text-lg"
                : "mt-6 max-w-2xl text-pretty text-base leading-relaxed text-zinc-600 md:text-lg"
            }
          >
            {description}
          </p>
        )}
      </div>
    </section>
  );
}

export function FinalCTA({
  title = "Ready for a stronger energy system?",
  description = "Book a free consultation and get practical engineering advice before you commit.",
  primaryLabel = "Get a free estimate",
}: {
  title?: string;
  description?: string;
  primaryLabel?: string;
}) {
  return (
    <section className="site-gutter overflow-hidden bg-paper py-20 md:py-28">
      <div className="relative mx-auto max-w-6xl text-center">
        <div
          className="absolute inset-x-8 top-10 -z-10 h-48 rounded-full bg-accent-warm/10 blur-3xl"
          aria-hidden="true"
        />
        <Kicker>Next step</Kicker>
        <h2 className="mx-auto max-w-5xl text-balance text-5xl font-semibold leading-[0.95] tracking-tight text-zinc-950 md:text-7xl lg:text-8xl">
          {title}
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-zinc-600 md:text-lg">
          {description}
        </p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={BOOKING_PATH}
            className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-accent-warm px-6 text-sm font-semibold text-navy shadow-lg shadow-brand/15 transition hover:bg-brand hover:text-white"
          >
            {primaryLabel}
            <span className="grid size-7 place-items-center rounded-full bg-white/18">
              <ArrowRight className="size-4" />
            </span>
          </a>
          <a
            href={formatPhoneHref(BUSINESS.primaryPhone)}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-zinc-950/10 bg-white px-6 text-sm font-semibold text-zinc-950 transition hover:border-accent-warm/40 hover:text-accent-warm"
          >
            <Phone className="size-4 text-accent-warm" />
            Call {BUSINESS.primaryPhone}
          </a>
        </div>
      </div>
    </section>
  );
}

export function Section({
  children,
  className = "",
  innerClassName = "",
  ...props
}: {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
} & ComponentPropsWithoutRef<"section">) {
  return (
    <section {...props} className={`site-gutter overflow-x-clip py-16 md:py-24 ${className}`}>
      <div className={`mx-auto w-full ${innerClassName}`}>{children}</div>
    </section>
  );
}
