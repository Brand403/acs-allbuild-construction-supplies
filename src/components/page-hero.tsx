import { useEffect, useState, type ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import type { PageHeroImage } from "@/lib/page-hero-data";

export interface HeroAction {
  label: string;
  href: string;
  variant?: "primary" | "secondary";
}

export function PageHero({
  image,
  images,
  eyebrow,
  title,
  description,
  actions = [],
  children,
  align = "left",
}: {
  image: PageHeroImage;
  images?: readonly PageHeroImage[];
  eyebrow: string;
  title: string;
  description: string;
  actions?: HeroAction[];
  children?: ReactNode;
  align?: "left" | "center";
}) {
  const centered = align === "center";
  const slides = images?.length ? images : [image];
  const [activeImage, setActiveImage] = useState(0);
  const [previousImage, setPreviousImage] = useState<number | null>(null);

  useEffect(() => {
    if (slides.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setActiveImage((current) => {
        setPreviousImage(current);
        return (current + 1) % slides.length;
      });
    }, 5500);

    return () => window.clearInterval(timer);
  }, [slides.length]);

  return (
    <section className="relative isolate flex min-h-screen min-h-[100svh] overflow-hidden bg-zinc-950 text-white">
      <div className="absolute inset-0 -z-20 overflow-hidden">
        {slides.map((slide, index) => {
          const active = index === activeImage;
          const previous = index === previousImage;
          return (
            <img
              key={slide.src}
              src={slide.src}
              alt={active ? slide.alt : ""}
              aria-hidden={!active}
              className={`absolute inset-0 size-full object-cover transition-[transform,opacity] duration-1000 ease-[cubic-bezier(.22,1,.36,1)] ${
                active ? "z-10 opacity-100" : previous ? "opacity-100" : "opacity-0"
              }`}
              style={{
                objectPosition: slide.position,
                transform: active
                  ? "translateY(0)"
                  : previous
                    ? "translateY(-100%)"
                    : "translateY(100%)",
              }}
              loading="eager"
              fetchPriority={index === 0 ? "high" : "auto"}
            />
          );
        })}
      </div>
      <div className="absolute inset-0 -z-10 bg-black/40" aria-hidden="true" />

      <div
        className={`site-gutter mx-auto flex w-full flex-col justify-end pb-20 pt-40 md:justify-center md:pb-24 md:pt-48 ${centered ? "items-center text-center" : "items-start"}`}
      >
        <div className={centered ? "max-w-4xl" : "max-w-3xl"}>
          <div
            className="hero-reveal mb-5 text-xs font-bold uppercase tracking-[0.16em] text-white/78"
            data-hero-reveal
          >
            {eyebrow}
          </div>
          <h1
            className="hero-reveal hero-reveal-delay-1 text-balance text-3xl font-semibold leading-[1.05] md:text-4xl lg:text-5xl"
            data-hero-reveal
          >
            {title}
          </h1>
          <p
            className={`hero-reveal hero-reveal-delay-2 mt-6 text-pretty text-base leading-7 text-white/76 md:text-lg md:leading-8 ${centered ? "mx-auto max-w-2xl" : "max-w-2xl"}`}
            data-hero-reveal
          >
            {description}
          </p>

          {actions.length > 0 && (
            <div
              className={`hero-reveal hero-reveal-delay-3 mt-8 flex flex-col gap-3 sm:flex-row ${centered ? "justify-center" : ""}`}
              data-hero-reveal
            >
              {actions.map((action) => (
                <a
                  key={`${action.href}-${action.label}`}
                  href={action.href}
                  className={
                    action.variant === "secondary"
                      ? "inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/24 bg-black/20 px-6 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/12 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                      : "inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-accent-warm px-6 text-sm font-semibold text-navy shadow-lg shadow-black/20 transition hover:bg-brand hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  }
                >
                  {action.label}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          )}

          {children}
        </div>
      </div>
    </section>
  );
}
