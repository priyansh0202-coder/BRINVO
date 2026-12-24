import { StudioIcon } from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { SERVICES, type DisciplineCardVariant } from "@/data/services";
import { BRAND } from "@/lib/constants";
import { getRevealProps } from "@/lib/reveal";
import { cn } from "@/lib/utils";

const CARD_STYLES: Record<
  DisciplineCardVariant,
  {
    card: string;
    tilt: string;
    indexText: string;
    iconCircle: string;
    title: string;
    desc: string;
  }
> = {
  dark: {
    card: "bg-dark-surface text-dark-on-surface",
    tilt: "sm:-rotate-2",
    indexText: "text-dark-on-surface",
    iconCircle: "bg-yellow text-on-yellow",
    title: "text-dark-on-surface",
    desc: "text-dark-on-surface-variant",
  },
  white: {
    card: "bg-light-surface-container-low text-light-on-surface",
    tilt: "sm:rotate-2",
    indexText: "text-indigo",
    iconCircle: "bg-lavender text-on-lavender",
    title: "text-light-on-surface",
    desc: "text-light-on-surface-variant",
  },
  indigo: {
    card: "bg-indigo text-on-indigo",
    tilt: "sm:-rotate-2",
    indexText: "text-lavender",
    iconCircle: "bg-light-surface-container-low text-indigo",
    title: "text-on-indigo",
    desc: "text-on-indigo/85",
  },
  yellow: {
    card: "bg-yellow text-on-yellow",
    tilt: "sm:rotate-2",
    indexText: "text-on-yellow",
    iconCircle: "bg-accent-orange text-on-accent-orange",
    title: "text-on-yellow",
    desc: "text-on-yellow/80",
  },
};

function StarburstBadge() {
  return (
    <div
      aria-hidden="true"
      className="hidden sm:flex h-16 w-16 md:h-20 md:w-20 shrink-0 items-center justify-center rounded-full bg-light-surface-container-low text-dark-surface"
    >
      <svg
        viewBox="0 0 32 32"
        className="h-7 w-7 md:h-8 md:w-8"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M16 1 L17.9 12.2 L26.6 5.4 L19.8 14.1 L31 16 L19.8 17.9 L26.6 26.6 L17.9 19.8 L16 31 L14.1 19.8 L5.4 26.6 L12.2 17.9 L1 16 L12.2 14.1 L5.4 5.4 L14.1 12.2 Z" />
      </svg>
    </div>
  );
}

function DisciplineIconCluster() {
  return (
    <div aria-hidden="true" className="relative h-40 w-44 mb-6 select-none">
      {/* Top circle */}
      <span className="absolute left-16 top-0 inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent-orange text-on-accent-orange border-2 border-light-surface">
        <StudioIcon name="sparkles" size={16} />
      </span>
      {/* Mid-left large circle */}
      <span className="absolute left-0 top-9 inline-flex h-16 w-16 items-center justify-center rounded-full bg-light-surface-container-low text-indigo border-2 border-light-surface">
        <StudioIcon name="globe" size={22} />
      </span>
      {/* Mid-right circle */}
      <span className="absolute right-2 top-11 inline-flex h-11 w-11 items-center justify-center rounded-full bg-indigo text-on-indigo border-2 border-light-surface">
        <StudioIcon name="shopping-bag" size={17} />
      </span>
      {/* Bottom largest circle */}
      <span className="absolute left-11 bottom-0 inline-flex h-20 w-20 items-center justify-center rounded-full bg-yellow text-on-yellow border-2 border-light-surface">
        <StudioIcon name="layers" size={26} />
      </span>
    </div>
  );
}

export function DisciplinesSection() {
  return (
    <section className="bg-lavender text-on-lavender py-20 md:py-28 overflow-x-clip">
      <Container>
        {/* Top Row: Eyebrow + Headline Left, Starburst Badge Right */}
        <div
          {...getRevealProps("fade-up")}
          className="flex items-start justify-between gap-6"
        >
          <div className="max-w-xl">
            <span className="inline-flex items-center rounded-full bg-light-surface-container-low px-4 py-1.5 type-label-sm font-medium text-light-on-surface mb-5">
              What We Do
            </span>
            <h2 className="type-display-md text-indigo">
              One studio. Multiple disciplines.
            </h2>
          </div>

          <StarburstBadge />
        </div>

        {/* Bottom Asymmetric Split: Left Index Cluster + Right Tilted 2x2 Cards */}
        <div className="mt-12 md:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-end">
          {/* Left Column: Cluster + Pill + 04 + Supporting Copy */}
          <div
            {...getRevealProps("slide-left")}
            className="lg:col-span-4 order-2 lg:order-1 flex flex-col items-start"
          >
            <DisciplineIconCluster />

            <span className="inline-flex items-center rounded-full bg-dark-surface px-4 py-1.5 type-label-sm font-medium text-dark-on-surface mb-3">
              {BRAND.philosophy}
            </span>

            <p className="font-display font-bold text-6xl md:text-7xl leading-none tracking-tight text-indigo mb-3">
              04
            </p>

            <p className="type-body-md text-on-lavender/85 max-w-[280px]">
              Focused capabilities across web, custom software, e-commerce, and
              practical AI—built as one cohesive digital team.
            </p>
          </div>

          {/* Right Column: Tight Tilted 2x2 Discipline Cards */}
          <div className="lg:col-span-8 order-1 lg:order-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5 max-w-2xl lg:ml-auto">
              {SERVICES.map((service, index) => {
                const styles = CARD_STYLES[service.disciplineVariant];
                return (
                  <div key={service.id} {...getRevealProps("fade-up", index)}>
                    <article
                      className={cn(
                        "relative h-full min-h-[240px] sm:min-h-[265px] rounded-2xl p-6 md:p-7 flex flex-col justify-between transition-transform duration-300 hover:rotate-0 hover:scale-[1.02] hover:z-20",
                        styles.card,
                        styles.tilt
                      )}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <span
                          className={cn(
                            "font-display font-bold text-4xl md:text-5xl leading-none tracking-tight",
                            styles.indexText
                          )}
                        >
                          {service.index}
                        </span>

                        <span
                          className={cn(
                            "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full",
                            styles.iconCircle
                          )}
                        >
                          <StudioIcon name={service.icon} size={20} />
                        </span>
                      </div>

                      <div className="pt-8 space-y-2">
                        <h3 className={cn("type-headline-md", styles.title)}>
                          {service.title}
                        </h3>
                        <p className={cn("type-body-md", styles.desc)}>
                          {service.disciplineSummary}
                        </p>
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
