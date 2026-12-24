import { cacheLife } from "next/cache";
import { StudioIcon } from "@/components/icons";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import {
  FOOTER_NAV_LINKS,
  FOOTER_SERVICES_LINKS,
  SOCIAL_PLACEHOLDERS,
} from "@/data/navigation";
import { BRAND, CONTACT_CONFIG } from "@/lib/constants";
import { getRevealProps } from "@/lib/reveal";

export async function Footer() {
  "use cache";
  cacheLife("days");

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark-surface text-dark-on-surface border-t border-dark-outline-variant overflow-hidden">
      <Container className="pt-16 md:pt-20 pb-8">
        {/* Top Row: Brand Overview + Links */}
        <div
          {...getRevealProps("fade-up")}
          className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 md:pb-12"
        >
          <div className="md:col-span-5 space-y-5">
            <div className="inline-flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-lavender px-3 py-1 type-mono-sm text-on-lavender">
                {BRAND.category}
              </span>
              <span className="type-mono-sm text-yellow">
                {BRAND.philosophy}
              </span>
            </div>
            <p className="type-body-lg text-dark-on-surface/90 max-w-md">
              {BRAND.description}
            </p>
            <div className="pt-1">
              <Button href="#contact" variant="lavender" size="md">
                <span>Start a Project</span>
                <StudioIcon name="arrow-up-right" size={16} />
              </Button>
            </div>
          </div>

          <div className="md:col-span-2 space-y-4">
            <h3 className="type-mono-sm uppercase tracking-wider text-dark-on-surface-variant">
              Navigation
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="type-body-md text-dark-on-surface/85 hover:text-lavender transition-colors rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lavender"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 space-y-4">
            <h3 className="type-mono-sm uppercase tracking-wider text-dark-on-surface-variant">
              Services
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_SERVICES_LINKS.map((service) => (
                <li key={service.label}>
                  <a
                    href={service.href}
                    className="type-body-md text-dark-on-surface/85 hover:text-yellow transition-colors rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lavender"
                  >
                    {service.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-4">
            <h3 className="type-mono-sm uppercase tracking-wider text-dark-on-surface-variant">
              Connect
            </h3>
            <a
              href={`mailto:${CONTACT_CONFIG.email}`}
              className="inline-block type-body-md text-dark-on-surface/90 hover:text-lavender transition-colors rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lavender"
            >
              {CONTACT_CONFIG.email}
            </a>
            <ul className="space-y-2">
              {SOCIAL_PLACEHOLDERS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    className="inline-flex items-center gap-2 type-body-md text-dark-on-surface/85 hover:text-lavender transition-colors rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lavender"
                  >
                    <span>{social.label}</span>
                    <span className="type-mono-sm text-[11px] text-dark-on-surface-variant">
                      ({social.handle})
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Center Floating Tagline Pill */}
        <div
          {...getRevealProps("fade-up", 1)}
          className="flex justify-center pb-6 md:pb-8"
        >
          <span className="inline-flex items-center rounded-full bg-light-surface text-light-on-surface px-5 py-2 type-label-lg font-semibold rotate-3 select-none">
            {BRAND.tagline}
          </span>
        </div>

        {/* Full-Width Centered Wordmark with Floating Discipline Pills */}
        <div
          {...getRevealProps("fade-up", 2)}
          className="relative w-full overflow-hidden pt-2"
        >
          <p
            aria-label="BRINVO."
            className="w-full text-center font-display font-bold tracking-[-0.05em] leading-[0.84] text-light-surface text-[clamp(4.25rem,17.5vw,13.5rem)] select-none whitespace-nowrap"
          >
            BRINVO<span className="text-lavender">.</span>
          </p>

          {/* Left Yellow Pill */}
          <span
            aria-hidden="true"
            className="hidden sm:inline-flex items-center rounded-full bg-yellow text-on-yellow px-4 md:px-5 py-1.5 md:py-2 type-label-sm md:type-label-lg font-semibold -rotate-3 absolute left-[12%] md:left-[16%] bottom-2 md:bottom-4 select-none"
          >
            Custom Software
          </span>

          {/* Right Lavender Pill */}
          <span
            aria-hidden="true"
            className="hidden sm:inline-flex items-center rounded-full bg-lavender text-on-lavender px-4 md:px-5 py-1.5 md:py-2 type-label-sm md:type-label-lg font-semibold -rotate-2 absolute right-[12%] md:right-[16%] bottom-3 md:bottom-5 select-none"
          >
            AI Solutions
          </span>
        </div>

        {/* Centered Bottom Legal Row */}
        <div
          {...getRevealProps("fade", 3)}
          className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-center type-label-sm text-dark-on-surface-variant"
        >
          <p>
            &copy; {currentYear} {BRAND.name} {BRAND.category}. All rights
            reserved.
          </p>
          <span aria-hidden="true" className="hidden sm:inline opacity-40">
            &bull;
          </span>
          <p className="type-mono-sm">{BRAND.philosophy}</p>
        </div>
      </Container>
    </footer>
  );
}
