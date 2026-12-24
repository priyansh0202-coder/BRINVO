"use client";

import { useEffect } from "react";
import { StudioIcon } from "@/components/icons";
import { HEADER_CTA, HEADER_NAV_LINKS } from "@/data/navigation";
import { BRAND } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <div
      id="mobile-navigation-drawer"
      aria-hidden={!isOpen}
      className={cn(
        "md:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-out border-b border-light-outline-variant bg-light-surface",
        isOpen ? "max-h-[480px] opacity-100" : "max-h-0 opacity-0 pointer-events-none border-b-0"
      )}
    >
      <nav
        aria-label="Mobile navigation"
        className="px-4 pt-3 pb-6 flex flex-col gap-2"
      >
        {HEADER_NAV_LINKS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            tabIndex={isOpen ? 0 : -1}
            onClick={onClose}
            className="flex items-center justify-between rounded-full px-4 py-3 type-title-lg text-light-on-surface hover:bg-light-surface-container transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo"
          >
            <span>{item.label}</span>
            <StudioIcon
              name="arrow-up-right"
              size={18}
              className="text-light-on-surface-variant"
            />
          </a>
        ))}

        <div className="pt-2 mt-1 border-t border-light-outline-variant flex items-center justify-between gap-3">
          <span className="type-mono-sm text-light-on-surface-variant pl-2">
            {BRAND.philosophy}
          </span>
          <a
            href={HEADER_CTA.href}
            tabIndex={isOpen ? 0 : -1}
            onClick={onClose}
            className="inline-flex items-center gap-2 rounded-full bg-dark-surface px-5 py-3 type-label-lg font-medium text-dark-on-surface hover:bg-indigo hover:text-on-indigo transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo"
          >
            <span>{HEADER_CTA.label}</span>
            <StudioIcon name="arrow-right" size={16} />
          </a>
        </div>
      </nav>
    </div>
  );
}
