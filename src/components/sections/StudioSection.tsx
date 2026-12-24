import { StudioIcon } from "@/components/icons";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BRAND, STUDIO_CAPABILITIES } from "@/lib/constants";
import { getRevealProps } from "@/lib/reveal";

export function StudioSection() {
  return (
    <section
      id="studio"
      className="bg-dark-surface text-dark-on-surface py-20 md:py-28 overflow-x-clip"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Studio Introduction & Philosophy */}
          <div {...getRevealProps("slide-left")} className="lg:col-span-6 space-y-8">
            <SectionHeading
              eyebrow="The Studio"
              eyebrowIndex="05"
              tone="dark"
              title="Small studio. Big ideas."
              description={BRAND.description}
            />

            <div className="rounded-xl bg-dark-surface-container-low border border-dark-outline-variant p-6 space-y-4">
              <div className="flex items-center justify-between gap-4">
                <span className="type-mono-sm uppercase tracking-wider text-lavender">
                  Studio Philosophy
                </span>
                <span className="type-mono-sm text-yellow">
                  {BRAND.philosophy}
                </span>
              </div>
              <p className="type-body-md text-dark-on-surface-variant">
                We keep our studio intentionally focused so every project gets
                direct technical leadership, clear communication, and software
                crafted around real business needs—never bloated templates or
                unnecessary complexity.
              </p>
            </div>

            <div>
              <Button href="#contact" variant="outline-dark" size="md">
                <span>Work With BRINVO.</span>
                <StudioIcon name="arrow-up-right" size={16} />
              </Button>
            </div>
          </div>

          {/* Right Column: Studio Snapshot, Capabilities & Statement */}
          <div className="lg:col-span-6 space-y-6">
            {/* Compact Studio Snapshot */}
            <div
              {...getRevealProps("slide-right", 1)}
              className="rounded-2xl bg-dark-surface-container-low border border-dark-outline-variant p-6 md:p-8 space-y-6"
            >
              <div className="flex items-center justify-between pb-4 border-b border-dark-outline-variant">
                <div>
                  <span className="type-mono-sm text-dark-on-surface-variant block">
                    STUDIO SNAPSHOT
                  </span>
                  <h3 className="type-title-lg text-dark-on-surface mt-1">
                    {BRAND.name} — {BRAND.category}
                  </h3>
                </div>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-lavender text-on-lavender">
                  <StudioIcon name="code" size={18} />
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl bg-dark-surface p-4 border border-dark-outline-variant">
                  <span className="type-mono-sm text-yellow block mb-1">
                    CORE FOCUS
                  </span>
                  <p className="type-body-md text-dark-on-surface">
                    Websites, Custom Software, E-commerce &amp; AI Solutions
                  </p>
                </div>
                <div className="rounded-xl bg-dark-surface p-4 border border-dark-outline-variant">
                  <span className="type-mono-sm text-lavender block mb-1">
                    GUIDING PRINCIPLE
                  </span>
                  <p className="type-body-md text-dark-on-surface">
                    {BRAND.tagline}
                  </p>
                </div>
              </div>

              {/* Capabilities & Technologies */}
              <div className="space-y-3 pt-2">
                <span className="type-mono-sm uppercase tracking-wider text-dark-on-surface-variant block">
                  Capabilities &amp; Stack
                </span>
                <div className="flex flex-wrap gap-2">
                  {STUDIO_CAPABILITIES.map((capability) => (
                    <span
                      key={capability}
                      className="rounded-full bg-dark-surface-container border border-dark-outline-variant px-3.5 py-1.5 type-label-sm text-dark-on-surface"
                    >
                      {capability}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Studio Philosophy Statement (Explicitly non-fabricated testimonial area) */}
            <div
              {...getRevealProps("slide-right", 2)}
              className="rounded-2xl bg-dark-surface-container border border-dark-outline-variant p-6 md:p-8 space-y-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="type-mono-sm rounded-full bg-dark-surface px-3 py-1 text-yellow border border-dark-outline-variant">
                  Studio Standard
                </span>
                <span className="type-mono-sm text-dark-on-surface-variant">
                  Client Perspectives — Coming Soon
                </span>
              </div>
              <blockquote className="type-headline-md text-dark-on-surface">
                &ldquo;Good technology should feel effortless for the people
                using it and dependable for the business behind it.&rdquo;
              </blockquote>
              <p className="type-label-sm text-dark-on-surface-variant">
                — {BRAND.name} {BRAND.category} ({BRAND.philosophy})
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
