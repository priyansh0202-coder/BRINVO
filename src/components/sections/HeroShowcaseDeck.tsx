"use client";

import { useEffect, useRef } from "react";
import { StudioIcon } from "@/components/icons";
import { BRAND } from "@/lib/constants";

function StudioStamp() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -left-2 -bottom-10 sm:-left-12 sm:-bottom-6 z-30 h-20 w-20 sm:h-24 sm:w-24 rounded-full bg-dark-surface text-dark-on-surface border-[3px] border-light-surface flex items-center justify-center select-none"
    >
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full p-1"
        aria-hidden="true"
      >
        <defs>
          <path
            id="brinvo-stamp-circle"
            d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
          />
        </defs>
        <text
          fill="currentColor"
          fontSize="8.2"
          fontWeight="600"
          letterSpacing="1.65"
          className="font-mono uppercase"
        >
          <textPath href="#brinvo-stamp-circle" startOffset="0%">
            INDEPENDENT DIGITAL STUDIO •
          </textPath>
        </text>
      </svg>
      <span className="absolute inline-flex h-8 w-8 items-center justify-center rounded-full text-yellow">
        <StudioIcon name="sparkles" size={18} strokeWidth={2} />
      </span>
    </div>
  );
}

export function HeroShowcaseDeck() {
  const deckRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = deckRef.current;
    if (!node) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) {
      node.style.setProperty("--scroll-progress", "0");
      return;
    }

    let frameId = 0;

    const updateProgress = () => {
      frameId = 0;
      const progress = Math.min(Math.max(window.scrollY / 280, 0), 1);
      node.style.setProperty("--scroll-progress", progress.toFixed(4));
    };

    const onScroll = () => {
      if (frameId === 0) {
        frameId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (frameId !== 0) {
        window.cancelAnimationFrame(frameId);
      }
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="relative flex items-center justify-center lg:justify-end pt-6 pb-14 md:py-8">
      <div
        ref={deckRef}
        style={
          {
            "--scroll-progress": "0",
          } as React.CSSProperties
        }
        className="relative w-[min(100%,calc(300px+32px*var(--scroll-progress)))] sm:w-[min(100%,calc(330px+46px*var(--scroll-progress)))] lg:mr-10 transition-[width] duration-150 ease-out"
      >
        {/* Back-Left Fanned Card — Websites (Tablet & Desktop) */}
        <div
          aria-hidden="true"
          style={{
            transform:
              "translateX(calc(-46px - 22px * var(--scroll-progress))) translateY(10px) rotate(-6deg)",
          }}
          className="hidden md:flex flex-col justify-between absolute inset-0 rounded-2xl bg-light-surface-container-lowest border-[3px] border-dark-surface p-4 z-0 will-change-transform"
        >
          <div className="flex items-center justify-between">
            <span className="type-mono-sm text-[11px] text-light-on-surface-variant">
              01 / WEBSITES
            </span>
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-lavender text-on-lavender">
              <StudioIcon name="globe" size={14} />
            </span>
          </div>

          <div className="space-y-2.5 my-auto">
            <div className="rounded-xl bg-light-surface p-3.5 border border-light-outline-variant space-y-2">
              <div className="h-2.5 w-3/4 rounded-full bg-light-on-surface" />
              <div className="h-2.5 w-1/2 rounded-full bg-light-on-surface/70" />
              <div className="pt-2 flex items-center gap-2">
                <span className="rounded-full bg-indigo px-2.5 py-0.5 type-mono-sm text-[10px] text-on-indigo">
                  Enquire
                </span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="h-14 rounded-lg bg-light-surface-container" />
              <div className="h-14 rounded-lg bg-lavender/45" />
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-light-outline-variant">
            <span className="type-label-sm text-light-on-surface">
              Digital Presence
            </span>
            <span className="type-mono-sm text-[11px] text-light-on-surface-variant">
              Responsive
            </span>
          </div>
        </div>

        {/* Back-Right Fanned Card — E-commerce (Tablet & Desktop) */}
        <div
          aria-hidden="true"
          style={{
            transform:
              "translateX(calc(46px + 22px * var(--scroll-progress))) translateY(-16px) rotate(6deg)",
          }}
          className="hidden md:flex flex-col justify-between absolute inset-0 rounded-2xl bg-indigo text-on-indigo border-[3px] border-dark-surface p-4 z-10 will-change-transform"
        >
          <div className="flex items-center justify-between">
            <span className="type-mono-sm text-[11px] text-on-indigo/80">
              03 / E-COMMERCE
            </span>
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-yellow text-on-yellow">
              <StudioIcon name="shopping-bag" size={14} />
            </span>
          </div>

          <div className="space-y-3 my-auto">
            <div className="rounded-xl bg-dark-surface/25 border border-on-indigo/15 p-3.5 space-y-2.5">
              <div className="h-20 rounded-lg bg-lavender/25 border border-on-indigo/20 flex items-center justify-center">
                <StudioIcon
                  name="shopping-bag"
                  size={22}
                  className="text-yellow"
                />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <div className="h-2 w-20 rounded-full bg-on-indigo" />
                  <div className="h-1.5 w-14 rounded-full bg-on-indigo/60" />
                </div>
                <span className="rounded-full bg-yellow px-2.5 py-1 type-mono-sm text-[10px] text-on-yellow">
                  Checkout
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-on-indigo/20">
            <span className="type-label-sm text-on-indigo">
              Commerce Flows
            </span>
            <span className="type-mono-sm text-[11px] text-on-indigo/75">
              Storefront
            </span>
          </div>
        </div>

        {/* Front Featured Card — Systems & AI (Visible on Mobile + Desktop) */}
        <div className="relative z-20 w-full h-[375px] sm:h-[400px] rounded-2xl bg-dark-surface text-dark-on-surface border-[3px] border-dark-surface overflow-hidden flex flex-col justify-between md:-rotate-1">
          {/* Top Showcase Viewport */}
          <div className="flex-1 m-2.5 mb-0 rounded-xl bg-dark-surface-container-low border border-dark-outline-variant p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-dark-surface-container px-3 py-1 type-mono-sm text-[11px] text-lavender">
                <StudioIcon name="layers" size={12} />
                <span>SYSTEMS &amp; AI</span>
              </span>
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-yellow text-on-yellow">
                <StudioIcon name="zap" size={14} />
              </span>
            </div>

            <div className="rounded-xl bg-dark-surface-container border border-dark-outline-variant p-3.5 space-y-3 my-auto">
              <div className="flex items-center justify-between">
                <span className="type-label-sm text-dark-on-surface">
                  Operational Workspace
                </span>
                <span className="type-mono-sm text-[10px] rounded-full bg-lavender/20 text-lavender px-2 py-0.5">
                  Active
                </span>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between rounded-lg bg-dark-surface px-3 py-2">
                  <span className="type-mono-sm text-[11px] text-dark-on-surface-variant">
                    Custom Web App
                  </span>
                  <span className="h-2 w-12 rounded-full bg-lavender" />
                </div>
                <div className="flex items-center justify-between rounded-lg bg-dark-surface px-3 py-2">
                  <span className="type-mono-sm text-[11px] text-dark-on-surface-variant">
                    Cited AI Search
                  </span>
                  <span className="h-2 w-14 rounded-full bg-yellow" />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-dark-on-surface-variant type-mono-sm text-[10px]">
              <span>Websites • Software • Commerce</span>
              <StudioIcon
                name="arrow-up-right"
                size={13}
                className="text-lavender"
              />
            </div>
          </div>

          {/* Bottom Bar with Unobstructed Title + Yellow Pill */}
          <div className="px-4 py-3.5 sm:pl-14 bg-dark-surface flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="type-title-lg text-dark-on-surface leading-tight truncate">
                {BRAND.name}
              </p>
              <p className="type-mono-sm text-[11px] text-dark-on-surface-variant truncate">
                {BRAND.philosophy}
              </p>
            </div>
            <a
              href="#work"
              className="shrink-0 inline-flex items-center rounded-full bg-yellow px-3.5 py-1.5 type-label-sm font-semibold text-on-yellow transition-colors hover:bg-lavender hover:text-on-lavender focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow"
            >
              Systems &amp; AI
            </a>
          </div>
        </div>

        {/* Overlapping Circular Studio Seal positioned cleanly outside the bottom-left */}
        <StudioStamp />
      </div>
    </div>
  );
}
