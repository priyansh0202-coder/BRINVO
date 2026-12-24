import { StudioIcon } from "@/components/icons";
import { HeroShowcaseDeck } from "@/components/sections/HeroShowcaseDeck";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { BRAND } from "@/lib/constants";

function ThreeDotsAccent({ tone }: { tone: "on-dark" | "on-light" }) {
  return (
    <span aria-hidden="true" className="inline-flex items-center gap-1 ml-0.5">
      <span
        className={
          tone === "on-dark"
            ? "h-1.5 w-1.5 rounded-full bg-yellow"
            : "h-1.5 w-1.5 rounded-full bg-on-lavender"
        }
      />
      <span
        className={
          tone === "on-dark"
            ? "h-1.5 w-1.5 rounded-full bg-yellow/55"
            : "h-1.5 w-1.5 rounded-full bg-on-lavender/55"
        }
      />
      <span
        className={
          tone === "on-dark"
            ? "h-1.5 w-1.5 rounded-full bg-yellow/25"
            : "h-1.5 w-1.5 rounded-full bg-on-lavender/25"
        }
      />
    </span>
  );
}

export function HomeSection() {
  return (
    <section
      id="home"
      className="bg-light-surface text-light-on-surface pt-6 pb-16 md:pt-8 md:pb-24 overflow-hidden"
    >
      <Container>
        {/* Top Sub-bar */}
        <div
          data-reveal-hero="up"
          className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-light-outline-variant"
        >
          <div className="inline-flex items-center rounded-2xl bg-light-surface-container px-4 py-2">
            <span className="type-label-sm text-light-on-surface tracking-wide">
              INDEPENDENT DIGITAL STUDIO
            </span>
          </div>

          <div className="inline-flex items-center gap-2 type-label-sm text-light-on-surface-variant">
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 rounded-full bg-terracotta"
            />
            <span>{BRAND.philosophy}</span>
          </div>
        </div>

        {/* Two-Column Split Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center pt-10 md:pt-14">
          {/* Left Section — Editorial Headline, Supporting Copy & CTAs */}
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            <h1
              data-reveal-hero="up"
              style={{ "--reveal-delay": "80ms" } as React.CSSProperties}
              className="type-display-lg text-light-on-surface max-w-xl"
            >
              <span>Your Business Idea. </span>
              <span className="inline-block rounded-full bg-lavender px-4 py-0.5 text-on-lavender -rotate-2 my-1">
                Our Technology.
              </span>{" "}
              <span className="inline-flex items-center gap-2.5 align-middle flex-wrap mt-1">
                <span
                  aria-hidden="true"
                  className="inline-flex items-center -space-x-2"
                >
                  <span className="inline-flex h-9 w-9 md:h-11 md:w-11 items-center justify-center rounded-full bg-terracotta text-on-terracotta border-2 border-light-surface">
                    <StudioIcon name="globe" size={16} />
                  </span>
                  <span className="inline-flex h-9 w-9 md:h-11 md:w-11 items-center justify-center rounded-full bg-lavender text-on-lavender border-2 border-light-surface">
                    <StudioIcon name="layers" size={16} />
                  </span>
                  <span className="inline-flex h-9 w-9 md:h-11 md:w-11 items-center justify-center rounded-full bg-indigo text-on-indigo border-2 border-light-surface">
                    <StudioIcon name="shopping-bag" size={16} />
                  </span>
                </span>
                <span>Real Impact.</span>
                <span
                  aria-hidden="true"
                  className="inline-flex h-9 md:h-11 items-center gap-1.5 rounded-full bg-yellow px-3.5 text-on-yellow shrink-0"
                >
                  <StudioIcon name="zap" size={18} />
                </span>
              </span>
            </h1>

            <p
              data-reveal-hero="up"
              style={{ "--reveal-delay": "160ms" } as React.CSSProperties}
              className="mt-6 max-w-md type-body-lg text-light-on-surface-variant"
            >
              We build modern websites, custom software, e-commerce
              experiences, and AI-powered solutions that help businesses work
              smarter and grow.
            </p>

            <div
              data-reveal-hero="up"
              style={{ "--reveal-delay": "240ms" } as React.CSSProperties}
              className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto"
            >
              <Button
                href="#work"
                variant="primary"
                size="lg"
                className="w-full sm:w-auto"
              >
                <span>Explore Our Work</span>
                <ThreeDotsAccent tone="on-dark" />
              </Button>
              <Button
                href="#contact"
                variant="lavender"
                size="lg"
                className="w-full sm:w-auto"
              >
                <span>Start a Project</span>
                <ThreeDotsAccent tone="on-light" />
              </Button>
            </div>
          </div>

          {/* Right Section — Scroll-Responsive Fanned 3-Card Deck */}
          <div
            data-reveal-hero="right"
            style={{ "--reveal-delay": "160ms" } as React.CSSProperties}
            className="lg:col-span-6"
          >
            <HeroShowcaseDeck />
          </div>
        </div>
      </Container>
    </section>
  );
}
