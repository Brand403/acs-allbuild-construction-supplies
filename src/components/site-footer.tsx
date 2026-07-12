import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { BOOKING_PATH, BUSINESS, CONTACT_METHODS, PROFILE_LINKS } from "@/lib/business-data";
import { SERVICES } from "@/lib/services-data";

export function SiteFooter() {
  return (
    <footer className="site-gutter border-t border-zinc-950/8 bg-white py-16">
      <div className="mx-auto w-full">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link
              to="/"
              aria-label="Newgen Engineering home"
              className="inline-block w-48 max-w-full"
            >
              <img
                src="/logo/down.webp"
                alt="Newgen Engineering"
                width="1966"
                height="471"
                loading="lazy"
                className="h-auto w-full object-contain"
              />
            </Link>
            <p className="mt-4 max-w-sm text-pretty text-sm leading-relaxed text-zinc-600">
              {BUSINESS.tagline}. Licensed solar, electrical, and mechanical services across Iloilo
              and Capiz.
            </p>
            <a
              href={BOOKING_PATH}
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-accent-warm px-5 text-sm font-semibold text-navy transition hover:bg-brand hover:text-white"
            >
              Get a free estimate <ArrowRight className="size-4" />
            </a>
          </div>

          <FooterGroup title="Services">
            {SERVICES.map((service) => (
              <li key={service.slug}>
                <Link to={service.path} className="text-zinc-600 hover:text-brand">
                  {service.shortTitle}
                </Link>
              </li>
            ))}
          </FooterGroup>

          <FooterGroup title="Company">
            <li>
              <Link to="/about" className="text-zinc-600 hover:text-brand">
                About us
              </Link>
            </li>
            <li>
              <Link to="/service-area" className="text-zinc-600 hover:text-brand">
                Service area
              </Link>
            </li>
            <li>
              <Link to="/reviews" className="text-zinc-600 hover:text-brand">
                Reviews
              </Link>
            </li>
            <li>
              <Link to="/contact" className="text-zinc-600 hover:text-brand">
                Contact
              </Link>
            </li>
          </FooterGroup>

          <div>
            <h4 className="mb-5 text-xs font-bold uppercase tracking-[0.16em] text-zinc-400">
              Contact
            </h4>
            <ul className="space-y-3 text-sm">
              {CONTACT_METHODS.slice(0, 3).map((method) => {
                const Icon = method.icon;
                const content = (
                  <span className="flex gap-2.5 text-zinc-600 hover:text-brand">
                    <Icon className="mt-0.5 size-4 shrink-0 text-accent-warm" />
                    <span>{method.value}</span>
                  </span>
                );
                return (
                  <li key={method.label}>
                    {method.href ? <a href={method.href}>{content}</a> : content}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-5 border-t border-zinc-950/8 pt-8 text-center text-xs font-semibold uppercase tracking-[0.14em] text-zinc-400 md:flex-row md:items-center md:text-left">
          <span>
            &copy; {new Date().getFullYear()} {BUSINESS.name}
          </span>
          <div className="flex flex-wrap justify-center gap-4 md:justify-end">
            {PROFILE_LINKS.map((profile) => (
              <a
                key={profile.name}
                href={profile.href}
                target="_blank"
                rel="noreferrer"
                className="hover:text-brand"
              >
                {profile.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="mb-5 text-xs font-bold uppercase tracking-[0.16em] text-zinc-400">{title}</h4>
      <ul className="space-y-3 text-sm font-semibold">{children}</ul>
    </div>
  );
}
