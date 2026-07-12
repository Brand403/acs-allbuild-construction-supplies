import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronDown, Facebook, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { ABOUT_LINKS } from "@/lib/about-navigation";
import { BOOKING_PATH, BUSINESS, PROFILE_LINKS, formatPhoneHref } from "@/lib/business-data";
import { closeMenu, toggleMenu, type MenuName } from "@/lib/header-menu-state";
import { SERVICES } from "@/lib/services-data";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<MenuName | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const desktopMenusRef = useRef<HTMLElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeMobileMenu = useCallback(() => {
    setOpen(false);
    setServicesOpen(false);
    setAboutOpen(false);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const menu = mobileMenuRef.current;
    const focusable = () =>
      Array.from(
        menu?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      );
    focusable()[0]?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMobileMenu();
        menuButtonRef.current?.focus();
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusable();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, closeMobileMenu]);

  useEffect(() => {
    if (!activeMenu) return;

    const dismissOnPointerDown = (event: PointerEvent) => {
      if (!desktopMenusRef.current?.contains(event.target as Node)) {
        setActiveMenu(closeMenu());
      }
    };
    const dismissOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveMenu(closeMenu());
    };

    document.addEventListener("pointerdown", dismissOnPointerDown);
    document.addEventListener("keydown", dismissOnEscape);
    return () => {
      document.removeEventListener("pointerdown", dismissOnPointerDown);
      document.removeEventListener("keydown", dismissOnEscape);
    };
  }, [activeMenu]);

  const headerSolid = scrolled || open || activeMenu !== null;

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div
          className={`site-gutter hidden border-b py-2 text-white transition duration-300 md:block ${
            headerSolid ? "border-white/10 bg-zinc-950" : "border-transparent bg-transparent"
          }`}
        >
          <div className="mx-auto flex w-full flex-wrap items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.14em]">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-white/72">
              <a
                href={formatPhoneHref(BUSINESS.primaryPhone)}
                className="inline-flex items-center gap-1.5 hover:text-white"
              >
                <Phone className="size-3.5" />
                {BUSINESS.primaryPhone}
              </a>
              <a
                href={`mailto:${BUSINESS.email}`}
                className="hidden items-center gap-1.5 hover:text-white sm:inline-flex"
              >
                <Mail className="size-3.5" />
                {BUSINESS.email}
              </a>
            </div>
            <div className="flex items-center gap-x-5 gap-y-1 text-white/72">
              <span className="hidden items-center gap-1.5 md:inline-flex">
                <MapPin className="size-3.5" />
                {BUSINESS.address}
              </span>
              <a
                href={PROFILE_LINKS[1]?.href ?? "https://facebook.com"}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="hover:text-white"
              >
                <Facebook className="size-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div
          className={`site-gutter border-b transition duration-300 ${
            headerSolid
              ? "border-zinc-950/8 bg-paper/92 text-zinc-950 shadow-sm backdrop-blur-xl"
              : "border-transparent bg-transparent text-white"
          }`}
        >
          <div className="relative mx-auto flex h-20 w-full items-center justify-between gap-4 xl:grid xl:grid-cols-[1fr_auto_1fr]">
            <nav
              ref={desktopMenusRef}
              className="hidden items-center gap-7 text-sm font-semibold xl:flex"
            >
              <Link to="/" className="transition hover:text-accent-warm">
                Home
              </Link>
              <MegaMenu
                name="services"
                label="Services"
                title="Our engineering services"
                viewAllHref="/services"
                viewAllLabel="View all services"
                active={activeMenu === "services"}
                onOpen={() => setActiveMenu("services")}
                onClose={() => setActiveMenu(closeMenu())}
                onToggle={() => setActiveMenu((current) => toggleMenu(current, "services"))}
              >
                {SERVICES.map((service) => {
                  const Icon = service.icon;
                  return (
                    <Link
                      key={service.slug}
                      to={service.path}
                      onClick={() => setActiveMenu(closeMenu())}
                      className="group flex min-h-20 gap-3 rounded-md border border-transparent p-3 transition hover:border-zinc-200 hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                    >
                      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand/10 text-brand">
                        <Icon className="size-5" />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-semibold text-zinc-950">
                          {service.shortTitle}
                        </span>
                        <span className="line-clamp-1 text-sm text-zinc-500">
                          {service.tagline}
                        </span>
                      </span>
                    </Link>
                  );
                })}
              </MegaMenu>
              <MegaMenu
                name="about"
                label="About us"
                title="Company"
                viewAllHref="/about"
                viewAllLabel="View about us"
                active={activeMenu === "about"}
                onOpen={() => setActiveMenu("about")}
                onClose={() => setActiveMenu(closeMenu())}
                onToggle={() => setActiveMenu((current) => toggleMenu(current, "about"))}
              >
                {ABOUT_LINKS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={`${item.to}-${item.hash ?? "top"}`}
                      to={item.to}
                      hash={item.hash}
                      hashScrollIntoView={{ behavior: "smooth", block: "start" }}
                      onClick={() => setActiveMenu(closeMenu())}
                      className="group flex min-h-20 gap-3 rounded-md border border-transparent p-3 transition hover:border-zinc-200 hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                    >
                      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent-warm/12 text-accent-warm">
                        <Icon className="size-5" />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-semibold text-zinc-950">{item.title}</span>
                        <span className="line-clamp-1 text-sm text-zinc-500">
                          {item.description}
                        </span>
                      </span>
                    </Link>
                  );
                })}
              </MegaMenu>
            </nav>

            <Link
              to="/"
              aria-label="Newgen Engineering home"
              className="relative block h-9 aspect-[1966/471] xl:justify-self-center sm:h-10"
            >
              <img
                src="/logo/ontop.webp"
                alt="Newgen Engineering"
                width="1966"
                height="471"
                className={`absolute inset-0 size-full object-contain transition-opacity duration-300 ${
                  headerSolid ? "opacity-0" : "opacity-100"
                }`}
              />
              <img
                src="/logo/down.webp"
                alt=""
                width="1966"
                height="471"
                aria-hidden="true"
                className={`absolute inset-0 size-full object-contain transition-opacity duration-300 ${
                  headerSolid ? "opacity-100" : "opacity-0"
                }`}
              />
            </Link>

            <div className="flex items-center justify-end gap-3">
              <nav className="hidden items-center gap-7 text-sm font-semibold xl:flex">
                <Link to="/reviews" className="transition hover:text-accent-warm">
                  Reviews
                </Link>
                <Link to="/contact" className="transition hover:text-accent-warm">
                  Contact
                </Link>
              </nav>
              <a
                href={BOOKING_PATH}
                className="hidden min-h-11 items-center gap-2 rounded-md bg-accent-warm px-5 text-sm font-semibold text-navy transition hover:bg-brand hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-warm focus-visible:ring-offset-2 xl:inline-flex"
              >
                Get a free estimate <ArrowRight className="size-4" />
              </a>
              <button
                ref={menuButtonRef}
                type="button"
                className={`grid size-11 place-items-center rounded-full border xl:hidden ${
                  headerSolid
                    ? "border-zinc-950/10 bg-white text-zinc-950"
                    : "border-white/20 bg-white/10 text-white"
                }`}
                onClick={() => setOpen((value) => !value)}
                aria-label={open ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={open}
                aria-controls="mobile-navigation"
              >
                {open ? <X className="size-5" /> : <Menu className="size-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {open && (
        <div
          ref={mobileMenuRef}
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label="Main navigation"
          className="fixed inset-0 z-40 overflow-y-auto bg-zinc-950 px-4 pb-8 pt-24 text-white sm:px-6 md:pt-32 xl:hidden"
        >
          <nav className="mx-auto flex max-w-xl flex-col gap-3">
            <div className="overflow-hidden rounded-lg border border-white/12 bg-white/[0.04]">
              <MobileLink index="01" href="/" label="Home" onClick={closeMobileMenu} />
              <MobileGroup
                index="02"
                label="Services"
                open={servicesOpen}
                onClick={() => setServicesOpen((value) => !value)}
              >
                {SERVICES.map((service) => (
                  <Link
                    key={service.slug}
                    to={service.path}
                    onClick={closeMobileMenu}
                    className="flex min-h-14 items-center gap-3 border-b border-white/10 px-4 py-3 text-sm font-semibold text-white/86 transition last:border-b-0 hover:bg-white/6"
                  >
                    <service.icon className="size-4 shrink-0 text-accent-warm" />
                    <span>{service.shortTitle}</span>
                  </Link>
                ))}
              </MobileGroup>
              <MobileGroup
                index="03"
                label="About us"
                open={aboutOpen}
                onClick={() => setAboutOpen((value) => !value)}
              >
                {ABOUT_LINKS.map((item) => (
                  <Link
                    key={`${item.to}-${item.hash ?? "top"}`}
                    to={item.to}
                    hash={item.hash}
                    hashScrollIntoView={{ behavior: "smooth", block: "start" }}
                    onClick={closeMobileMenu}
                    className="flex min-h-14 items-center gap-3 border-b border-white/10 px-4 py-3 text-sm font-semibold text-white/86 transition last:border-b-0 hover:bg-white/6"
                  >
                    <item.icon className="size-4 shrink-0 text-accent-warm" />
                    <span>{item.title}</span>
                  </Link>
                ))}
              </MobileGroup>
              <MobileLink index="04" href="/reviews" label="Reviews" onClick={closeMobileMenu} />
              <MobileLink index="05" href="/contact" label="Contact" onClick={closeMobileMenu} />
            </div>
            <a
              href={BOOKING_PATH}
              onClick={closeMobileMenu}
              className="mt-4 inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-accent-warm px-5 text-sm font-semibold text-navy transition hover:bg-brand hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-warm"
            >
              Get a free estimate <ArrowRight className="size-4" />
            </a>
            <div className="mt-2 rounded-lg border border-white/10 bg-white/6 p-5 text-sm text-white/72">
              <div className="font-semibold text-white">{BUSINESS.address}</div>
              <a
                href={formatPhoneHref(BUSINESS.primaryPhone)}
                className="mt-3 block hover:text-white"
              >
                {BUSINESS.primaryPhone}
              </a>
              <a href={`mailto:${BUSINESS.email}`} className="mt-1 block hover:text-white">
                {BUSINESS.email}
              </a>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}

function MegaMenu({
  name,
  label,
  title,
  viewAllHref,
  viewAllLabel,
  children,
  active,
  onOpen,
  onClose,
  onToggle,
}: {
  name: MenuName;
  label: string;
  title: string;
  viewAllHref: string;
  viewAllLabel: string;
  children: React.ReactNode;
  active: boolean;
  onOpen: () => void;
  onClose: () => void;
  onToggle: () => void;
}) {
  const panelId = `${name}-mega-menu`;

  return (
    <div
      className="group relative"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) onClose();
      }}
    >
      <button
        type="button"
        onClick={onToggle}
        onFocus={onOpen}
        className={`inline-flex items-center gap-1.5 transition hover:text-accent-warm focus-visible:outline-none focus-visible:text-accent-warm group-hover:text-accent-warm ${
          active ? "text-accent-warm" : ""
        }`}
        aria-expanded={active}
        aria-controls={panelId}
      >
        {label}
        <ChevronDown
          className={`size-4 transition group-hover:rotate-180 ${active ? "rotate-180" : ""}`}
        />
      </button>
      <div
        id={panelId}
        className={`absolute left-0 top-full w-[min(680px,calc(100vw-3rem))] pt-4 transition duration-150 ${
          active
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-1 opacity-0 pointer-events-none group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-hover:pointer-events-auto"
        }`}
      >
        <div className="overflow-hidden rounded-lg border border-zinc-200 bg-white text-zinc-950 shadow-xl shadow-zinc-950/12">
          <div className="p-4">
            <div className="mb-2 px-3 text-xs font-bold uppercase tracking-[0.16em] text-zinc-400">
              {title}
            </div>
            <div className="grid grid-cols-2 gap-1">{children}</div>
          </div>
          <div className="flex items-center justify-between gap-4 border-t border-zinc-200 bg-zinc-50 px-5 py-3">
            <a
              href={viewAllHref}
              className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-brand hover:text-accent-warm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              {viewAllLabel} <ArrowRight className="size-4" />
            </a>
            <a
              href={BOOKING_PATH}
              className="inline-flex min-h-10 items-center gap-2 rounded-md bg-accent-warm px-4 text-sm font-semibold text-navy transition hover:bg-brand hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-warm"
            >
              Free consultation <ArrowRight className="size-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function MobileLink({
  index,
  href,
  label,
  onClick,
}: {
  index: string;
  href: string;
  label: string;
  onClick: () => void;
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      className="flex min-h-16 items-center gap-4 border-b border-white/10 px-5 text-lg font-semibold transition last:border-b-0 hover:bg-white/6"
    >
      <span className="text-sm font-bold text-accent-warm">{index}</span>
      {label}
    </a>
  );
}

function MobileGroup({
  index,
  label,
  open,
  onClick,
  children,
}: {
  index: string;
  label: string;
  open: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="border-b border-white/10 last:border-b-0">
      <button
        type="button"
        onClick={onClick}
        className="flex min-h-16 w-full items-center gap-4 px-5 text-left text-lg font-semibold transition hover:bg-white/6"
        aria-expanded={open}
      >
        <span className="text-sm font-bold text-accent-warm">{index}</span>
        <span className="flex-1">{label}</span>
        <ChevronDown className={`size-5 transition ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <div className="border-t border-white/10 bg-black/20">{children}</div>}
    </div>
  );
}
