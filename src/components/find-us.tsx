import { ArrowUpRight } from "lucide-react";
import { Kicker } from "@/components/page-sections";

export function FindUs() {
  return (
    <section className="site-gutter overflow-hidden bg-paper py-14 md:py-20">
      <div className="mx-auto grid w-full gap-10 lg:grid-cols-[minmax(0,.72fr)_minmax(0,1.28fr)] lg:items-center lg:gap-14">
        <div className="max-w-2xl">
          <Kicker>Find us</Kicker>
          <h2 className="text-3xl font-semibold leading-tight text-zinc-950 md:text-5xl">
            Follow the work from the field.
          </h2>
          <p className="mt-5 text-base leading-7 text-zinc-600">
            See Newgen installations, project updates, and practical engineering work as it happens
            across Iloilo and Capiz.
          </p>
          <a
            href="https://www.facebook.com/share/r/1DTA7kctMn/"
            target="_blank"
            rel="noreferrer"
            className="mt-7 inline-flex min-h-12 items-center gap-3 rounded-lg bg-brand px-5 text-sm font-semibold text-white transition hover:bg-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-warm focus-visible:ring-offset-2"
          >
            <img
              src="/logo/facebook.svg"
              alt=""
              loading="lazy"
              className="size-5"
              aria-hidden="true"
            />
            View on Facebook
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>

        <div className="w-full">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-zinc-950 shadow-xl shadow-navy/15 md:aspect-[4/3]">
            <div
              className="absolute inset-0 scale-110 bg-[url('/assets/pages/find-us-facebook-reel-poster.webp')] bg-cover bg-center opacity-35 blur-xl"
              aria-hidden="true"
            />
            <div className="absolute inset-0 bg-navy/55" aria-hidden="true" />
            <video
              src="/assets/pages/find-us-facebook-reel.mp4"
              poster="/assets/pages/find-us-facebook-reel-poster.webp"
              controls
              playsInline
              preload="metadata"
              aria-label="Newgen Engineering team installing solar equipment and system wiring"
              className="relative size-full object-contain"
            >
              Your browser does not support embedded video playback.
            </video>
          </div>
          <p className="mt-3 text-xs leading-5 text-zinc-500">
            Inverter, battery, and system wiring installation by the Newgen field team.
          </p>
        </div>
      </div>
    </section>
  );
}
