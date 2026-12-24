"use client";

import { useState } from "react";
import { StudioIcon } from "@/components/icons";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { Container } from "@/components/ui/Container";
import { HEADER_CTA, HEADER_NAV_LINKS } from "@/data/navigation";
import { BRAND } from "@/lib/constants";

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-light-surface/90 backdrop-blur-md border-b border-light-outline-variant/80">
      <Container>
        <div className="flex h-16 md:h-20 items-center justify-between gap-4">
          {/* Brand */}
          <a
            href="#home"
            onClick={() => setIsMobileMenuOpen(false)}
            className="inline-flex items-center gap-2.5 rounded-full py-1 pr-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo"
          >
            <span className="font-display text-xl md:text-2xl font-bold tracking-tight text-light-on-surface">
              {BRAND.name}
            </span>
            <span className="hidden sm:inline-flex items-center rounded-full bg-light-surface-container px-2.5 py-0.5 type-mono-sm text-light-on-surface-variant">
              {BRAND.category}
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1"
          >
            {HEADER_NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-4 py-2 type-label-lg text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container-low transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA + Mobile Hamburger */}
          <div className="flex items-center gap-2">
            <a
              href={HEADER_CTA.href}
              className="hidden md:inline-flex items-center gap-2 rounded-full bg-dark-surface px-5 py-2.5 type-label-lg font-medium text-dark-on-surface transition-colors duration-200 hover:bg-indigo hover:text-on-indigo focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo"
            >
              <span>{HEADER_CTA.label}</span>
              <StudioIcon name="arrow-up-right" size={16} />
            </a>

            <button
              type="button"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={
                isMobileMenuOpen
                  ? "Close navigation menu"
                  : "Open navigation menu"
              }
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo"
            >
              <StudioIcon name={isMobileMenuOpen ? "x" : "menu"} size={20} />
            </button>
          </div>
        </div>
      </Container>

      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
    </header>
  );
}
