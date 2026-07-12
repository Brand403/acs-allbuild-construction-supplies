import { ArrowUpRight, ChevronLeft, ChevronRight, Facebook, Maximize2, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Kicker } from "@/components/page-sections";
import { PROJECTS, nextProjectIndex, previousProjectIndex } from "@/lib/projects-data";

export function RecentProjects() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const projectButtons = useRef<Array<HTMLButtonElement | null>>([]);
  const projectsTrack = useRef<HTMLDivElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const selectedProject = selectedIndex === null ? null : PROJECTS[selectedIndex];

  const showPrevious = useCallback(() => {
    setSelectedIndex((current) =>
      current === null ? null : previousProjectIndex(current, PROJECTS.length),
    );
  }, []);

  const showNext = useCallback(() => {
    setSelectedIndex((current) =>
      current === null ? null : nextProjectIndex(current, PROJECTS.length),
    );
  }, []);

  const closeLightbox = useCallback(() => {
    const returnIndex = selectedIndex;
    setSelectedIndex(null);
    requestAnimationFrame(() => {
      if (returnIndex !== null) projectButtons.current[returnIndex]?.focus();
    });
  }, [selectedIndex]);

  const scrollToProject = useCallback((index: number) => {
    const track = projectsTrack.current;
    const target = track?.children.item(index) as HTMLElement | null;
    if (!track || !target) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setActiveProjectIndex(index);
    track.scrollTo({
      left: target.offsetLeft - track.offsetLeft,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }, []);

  const showPreviousSlide = useCallback(() => {
    scrollToProject(previousProjectIndex(activeProjectIndex, PROJECTS.length));
  }, [activeProjectIndex, scrollToProject]);

  const showNextSlide = useCallback(() => {
    scrollToProject(nextProjectIndex(activeProjectIndex, PROJECTS.length));
  }, [activeProjectIndex, scrollToProject]);

  useEffect(() => {
    if (selectedIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [closeLightbox, selectedIndex, showNext, showPrevious]);

  return (
    <section id="projects" className="site-gutter scroll-mt-32 bg-white py-14 md:py-20">
      <div className="mx-auto w-full">
        <div className="grid gap-5 border-b border-zinc-950/10 pb-8 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <Kicker>Recent projects</Kicker>
            <h2 className="max-w-3xl text-3xl font-semibold leading-tight text-zinc-950 md:text-5xl">
              Real installations, documented in the field.
            </h2>
          </div>
          <a
            href={PROJECTS[0].facebookUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand transition hover:text-accent-warm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            <Facebook className="size-4" aria-hidden="true" />
            See more on Facebook
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-6 flex items-center justify-between sm:hidden">
          <div className="text-sm font-bold text-zinc-500" role="status" aria-live="polite">
            {String(activeProjectIndex + 1).padStart(2, "0")} /{" "}
            {String(PROJECTS.length).padStart(2, "0")}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={showPreviousSlide}
              className="grid size-11 place-items-center rounded-md border border-brand/20 bg-white text-brand transition hover:border-brand hover:bg-brand hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-warm"
              aria-label="View previous project slide"
            >
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={showNextSlide}
              className="grid size-11 place-items-center rounded-md bg-accent-warm text-navy transition hover:bg-brand hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-warm"
              aria-label="View next project slide"
            >
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          ref={projectsTrack}
          onScroll={(event) => {
            if (window.innerWidth >= 640 || event.currentTarget.clientWidth === 0) return;
            const track = event.currentTarget;
            const nextIndex = Array.from(track.children).reduce((closestIndex, child, index) => {
              const closest = track.children.item(closestIndex) as HTMLElement;
              const candidate = child as HTMLElement;
              const closestDistance = Math.abs(
                closest.offsetLeft - track.offsetLeft - track.scrollLeft,
              );
              const candidateDistance = Math.abs(
                candidate.offsetLeft - track.offsetLeft - track.scrollLeft,
              );
              return candidateDistance < closestDistance ? index : closestIndex;
            }, 0);
            setActiveProjectIndex(nextIndex);
          }}
          className="mt-5 grid auto-cols-[100%] grid-flow-col gap-x-5 gap-y-9 overflow-x-auto snap-x snap-mandatory overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mt-8 sm:grid-flow-row sm:auto-cols-auto sm:grid-cols-2 sm:overflow-visible sm:snap-none lg:grid-cols-3"
        >
          {PROJECTS.map((project, index) => (
            <article key={project.image} className="min-w-0 snap-start sm:snap-align-none">
              <button
                ref={(element) => {
                  projectButtons.current[index] = element;
                }}
                type="button"
                onClick={() => setSelectedIndex(index)}
                className="group relative block w-full overflow-hidden rounded-md bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
                aria-label={`Open project ${index + 1}: ${project.title}`}
              >
                <img
                  src={project.image}
                  alt={project.alt}
                  className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-[1.02]"
                  loading="lazy"
                />
                <span className="absolute bottom-3 right-3 grid size-9 place-items-center rounded-md bg-zinc-950/82 text-white backdrop-blur-sm transition group-hover:bg-accent-warm group-hover:text-navy">
                  <Maximize2 className="size-4" aria-hidden="true" />
                </span>
              </button>
              <div className="mt-4">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-base font-semibold leading-6 text-zinc-950">
                    {project.title}
                  </h3>
                  <span className="pt-1 text-xs font-bold text-zinc-400">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-6 text-zinc-600">{project.description}</p>
                <a
                  href={project.facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-brand hover:text-accent-warm"
                >
                  View original post <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && selectedIndex !== null && (
        <div
          className="fixed inset-0 z-[100] flex bg-zinc-950/96 text-white"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-lightbox-title"
          onMouseDown={(event) => {
            if (event.currentTarget === event.target) closeLightbox();
          }}
        >
          <button
            type="button"
            onClick={closeLightbox}
            className="absolute right-4 top-4 z-20 grid size-11 place-items-center rounded-md border border-white/16 bg-black/40 text-white transition hover:bg-white/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            aria-label="Close project viewer"
            title="Close"
            autoFocus
          >
            <X className="size-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={showPrevious}
            className="absolute left-3 top-1/2 z-20 grid size-11 -translate-y-1/2 place-items-center rounded-md border border-white/16 bg-black/40 text-white transition hover:bg-white/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white md:left-6"
            aria-label="View previous project"
            title="Previous project"
          >
            <ChevronLeft className="size-6" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={showNext}
            className="absolute right-3 top-1/2 z-20 grid size-11 -translate-y-1/2 place-items-center rounded-md border border-white/16 bg-black/40 text-white transition hover:bg-white/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white md:right-6"
            aria-label="View next project"
            title="Next project"
          >
            <ChevronRight className="size-6" aria-hidden="true" />
          </button>

          <div className="mx-auto flex h-full w-full max-w-7xl flex-col px-4 pb-5 pt-16 md:px-20 md:pb-7 md:pt-7">
            <div
              className="min-h-0 flex-1"
              onTouchStart={(event) => {
                touchStartX.current = event.touches[0]?.clientX ?? null;
              }}
              onTouchEnd={(event) => {
                if (touchStartX.current === null) return;
                const distance =
                  (event.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
                if (Math.abs(distance) > 48) {
                  if (distance > 0) showPrevious();
                  else showNext();
                }
                touchStartX.current = null;
              }}
            >
              <img
                src={selectedProject.image}
                alt={selectedProject.alt}
                className="size-full object-contain"
              />
            </div>
            <div className="mx-auto mt-4 grid w-full max-w-4xl gap-3 border-t border-white/14 pt-4 sm:grid-cols-[1fr_auto] sm:items-end">
              <div>
                <div className="text-sm font-bold text-white/72">
                  {String(selectedIndex + 1).padStart(2, "0")} /{" "}
                  {String(PROJECTS.length).padStart(2, "0")}
                </div>
                <h2 id="project-lightbox-title" className="mt-1 text-lg font-semibold">
                  {selectedProject.title}
                </h2>
                <p className="mt-1 text-sm leading-6 text-white/64">
                  {selectedProject.description}
                </p>
              </div>
              <a
                href={selectedProject.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-white hover:text-accent-warm"
              >
                View on Facebook <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
