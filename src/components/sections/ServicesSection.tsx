"use client";

import { useState } from "react";
import { StudioIcon } from "@/components/icons";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceItem } from "@/components/ui/ServiceItem";
import { SERVICES, type ServiceId } from "@/data/services";
import { getRevealProps } from "@/lib/reveal";

export function ServicesSection() {
  const [activeId, setActiveId] = useState<ServiceId>(SERVICES[0].id);

  const activeService =
    SERVICES.find((service) => service.id === activeId) ?? SERVICES[0];

  return (
    <section
      id="services"
      className="bg-dark-surface text-dark-on-surface py-20 md:py-28 overflow-x-clip"
    >
      <Container>
        <div
          {...getRevealProps("fade-up")}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-dark-outline-variant"
        >
          <SectionHeading
            eyebrow="Services & Philosophy"
            eyebrowIndex="01"
            tone="dark"
            title="We turn complexity into clarity."
            description="From your first digital presence to powerful business applications, we build technology around the way your business works."
          />

          <div className="flex items-center gap-3 self-start lg:self-end shrink-0">
            <span className="inline-flex items-center gap-2 rounded-full bg-dark-surface-container border border-dark-outline-variant px-4 py-2 type-mono-sm text-lavender">
              <span>Build. Innovate. Evolve.</span>
            </span>
          </div>
        </div>

        {/* Interactive 4-Item Service Switcher */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Switcher List */}
          <div
            role="tablist"
            aria-label="BRINVO Studio Services"
            className="lg:col-span-5 flex flex-col gap-3"
          >
            {SERVICES.map((service, index) => (
              <div key={service.id} {...getRevealProps("slide-left", index)}>
                <ServiceItem
                  service={service}
                  isActive={service.id === activeService.id}
                  onSelect={() => setActiveId(service.id)}
                />
              </div>
            ))}
          </div>

          {/* Active Service Details Panel */}
          <div
            {...getRevealProps("slide-right", 1)}
            role="tabpanel"
            id={`service-panel-${activeService.id}`}
            aria-labelledby={`service-tab-${activeService.id}`}
            className="lg:col-span-7 rounded-2xl bg-dark-surface-container-low border border-dark-outline-variant p-6 md:p-10"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-dark-outline-variant">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-lavender text-on-lavender">
                  <StudioIcon name={activeService.icon} size={22} />
                </span>
                <div>
                  <span className="type-mono-sm text-yellow block">
                    SERVICE {activeService.index}
                  </span>
                  <h3 className="type-headline-md text-dark-on-surface">
                    {activeService.title}
                  </h3>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {activeService.deliverableTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-dark-surface-container border border-dark-outline-variant px-3 py-1 type-mono-sm text-dark-on-surface-variant"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="py-6 space-y-6">
              <p className="type-body-lg text-dark-on-surface">
                {activeService.description}
              </p>

              <ul className="space-y-3">
                {activeService.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-3 type-body-md text-dark-on-surface-variant"
                  >
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-yellow/15 text-yellow">
                      <StudioIcon name="check" size={13} />
                    </span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6 border-t border-dark-outline-variant flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <span className="type-label-sm text-dark-on-surface-variant">
                Tailored to your business workflow and goals.
              </span>
              <Button href="#contact" variant="lavender" size="md">
                <span>Discuss {activeService.title}</span>
                <StudioIcon name="arrow-up-right" size={16} />
              </Button>
            </div>
          </div>
        </div>

        {/* Split Typography Treatment: Turning Ideas Into Impact. */}
        <div
          {...getRevealProps("fade-up")}
          className="mt-16 md:mt-20 pt-12 border-t border-dark-outline-variant"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-7">
              <p className="type-display-md text-dark-on-surface leading-tight">
                <span className="block">Turning Ideas</span>
                <span className="inline-flex flex-wrap items-center gap-3 mt-1">
                  <span className="rounded-full bg-lavender px-4 py-1 text-on-lavender">
                    Into
                  </span>
                  <span className="text-yellow">Impact.</span>
                </span>
              </p>
            </div>
            <div className="md:col-span-5 md:text-right space-y-2">
              <p className="type-body-md text-dark-on-surface-variant">
                Thoughtful engineering, distinctive visual craft, and practical
                technology designed to grow alongside your business.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
