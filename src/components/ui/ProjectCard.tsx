import Image from "next/image";
import { StudioIcon, type IconName } from "@/components/icons";
import type { ProjectItem, ProjectVisualType } from "@/data/projects";

interface ProjectCardProps {
  project: ProjectItem;
}

interface ScreenshotPreviewConfig {
  primarySrc: string;
  secondarySrc?: string;
  secondaryAlt?: string;
  badgeIcon: IconName;
}

const SCREENSHOT_PREVIEWS: Partial<
  Record<ProjectVisualType, ScreenshotPreviewConfig>
> = {
  "interior-website": {
    primarySrc: "/images/projects/colourfull-hero.jpg",
    secondarySrc: "/images/projects/colourfull-projects.jpg",
    secondaryAlt: "Colourfull Spaces Interiors project gallery preview",
    badgeIcon: "globe",
  },
  "layrix-lab": {
    primarySrc: "/images/projects/layrix-storefront.jpg",
    secondarySrc: "/images/projects/layrix-admin.jpg",
    secondaryAlt: "Layrix Lab admin dashboard preview",
    badgeIcon: "shopping-bag",
  },
  "akanksha-mehendi": {
    primarySrc: "/images/projects/akanksha-hero.jpg",
    secondarySrc: "/images/projects/akanksha-products.jpg",
    secondaryAlt: "Akanksha Mehendi Artist products catalog preview",
    badgeIcon: "sparkles",
  },
  "ai-chatbot": {
    primarySrc: "/images/projects/ai-chatbot.png",
    badgeIcon: "file-text",
  },
};

function ProjectVisual({
  project,
}: {
  project: ProjectItem;
}) {
  const screenshotConfig = SCREENSHOT_PREVIEWS[project.visualType];

  return (
    <div
      role={screenshotConfig ? undefined : "img"}
      aria-label={screenshotConfig ? undefined : project.imageAlt}
      className="relative aspect-[16/9] w-full overflow-hidden rounded-lg bg-dark-surface-container-low border border-dark-outline-variant select-none"
    >
      {/* Top-Left Index Circle Badge */}
      <span className="absolute left-3 top-3 z-20 inline-flex h-7 w-7 items-center justify-center rounded-full bg-dark-surface/85 backdrop-blur-sm border border-dark-outline-variant type-mono-sm text-[11px] text-dark-on-surface">
        {project.index}
      </span>

      {/* Top-Right Cream Category Pill (Reference-Matched) */}
      <span className="absolute right-3 top-3 z-20 inline-flex items-center gap-1.5 rounded-full bg-light-surface-container-lowest/95 px-3 py-1 type-label-sm font-medium text-light-on-surface border border-light-outline-variant/60">
        {screenshotConfig ? (
          <StudioIcon
            name={screenshotConfig.badgeIcon}
            size={12}
            className="text-indigo"
          />
        ) : null}
        <span>{project.category}</span>
      </span>

      {/* Layered Real Screenshots for Client Builds */}
      {screenshotConfig ? (
        <div className="relative h-full w-full">
          <Image
            src={screenshotConfig.primarySrc}
            alt={project.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 45vw"
            className="object-cover object-top"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-dark-surface/75 via-dark-surface/10 to-dark-surface/20"
          />

          {/* Floating Secondary Screen Inset when available */}
          {screenshotConfig.secondarySrc ? (
            <div className="absolute right-2.5 bottom-2.5 z-10 w-[48%] aspect-[16/10] overflow-hidden rounded-sm border border-lavender/50 bg-dark-surface transition-transform duration-300 group-hover:scale-[1.03]">
              <Image
                src={screenshotConfig.secondarySrc}
                alt={screenshotConfig.secondaryAlt ?? ""}
                fill
                sizes="(max-width: 768px) 48vw, 22vw"
                className="object-cover object-left-top"
              />
            </div>
          ) : null}
        </div>
      ) : (
        /* AI Document Chatbot Mockup */
        <div className="h-full w-full p-4 pt-12 flex flex-col justify-between gap-2">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-dark-surface-container border border-dark-outline-variant px-2.5 py-1 type-mono-sm text-[10px] text-dark-on-surface">
              <StudioIcon name="file-text" size={11} className="text-lavender" />
              Policy_Guide.pdf
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-yellow/15 border border-yellow/40 px-2 py-0.5 type-mono-sm text-[10px] text-yellow">
              <StudioIcon name="sparkles" size={10} />
              Cited
            </span>
          </div>
          <div className="ml-auto max-w-[75%] rounded-lg bg-indigo px-3 py-1.5">
            <div className="h-1.5 w-32 rounded-full bg-on-indigo/90" />
          </div>
          <div className="mr-auto w-full rounded-lg bg-dark-surface-container border border-dark-outline-variant p-2.5 space-y-1.5">
            <div className="h-1.5 w-11/12 rounded-full bg-dark-on-surface/85" />
            <div className="h-1.5 w-4/5 rounded-full bg-dark-on-surface/65" />
            <div className="flex items-center gap-1.5 pt-0.5">
              <span className="rounded-full bg-lavender px-2 py-0.5 type-mono-sm text-[9px] text-on-lavender">
                [1] Sec. 4.2
              </span>
              <span className="rounded-full bg-dark-surface border border-dark-outline-variant px-2 py-0.5 type-mono-sm text-[9px] text-dark-on-surface-variant">
                [2] Appendix A
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function ProjectCard({ project }: ProjectCardProps) {
  const isExternal = project.href.startsWith("http");

  return (
    <article className="group h-full flex flex-col justify-between rounded-xl bg-dark-surface text-dark-on-surface border border-dark-outline-variant p-3.5 md:p-4 transition-colors duration-200 hover:border-lavender/60">
      <div>
        {/* Compact Visual Frame */}
        <div className="transition-transform duration-300 group-hover:-translate-y-0.5">
          <ProjectVisual project={project} />
        </div>

        {/* Compact Title + Description + CTA Row */}
        <div className="mt-3.5 px-1 flex flex-col sm:flex-row sm:items-start justify-between gap-3">
          <div className="space-y-1 min-w-0">
            <h3 className="type-title-lg text-dark-on-surface leading-snug">
              {project.title}
            </h3>
            <p className="text-[13px] leading-[1.45] text-dark-on-surface-variant">
              {project.description}
            </p>
          </div>

          <a
            href={project.href}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noopener noreferrer" : undefined}
            className="shrink-0 self-start inline-flex items-center gap-1.5 rounded-full bg-lavender px-4 py-2 type-label-sm font-semibold text-on-lavender transition-colors duration-200 hover:bg-yellow hover:text-on-yellow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lavender"
          >
            <span>{project.ctaLabel}</span>
            <StudioIcon name="arrow-up-right" size={14} />
          </a>
        </div>
      </div>

      {/* Compact Tech Tags Strip */}
      <div className="mt-3 pt-2.5 px-1 border-t border-dark-outline-variant/80 flex flex-wrap items-center gap-1.5">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="type-mono-sm text-[11px] rounded-full bg-dark-surface-container px-2.5 py-0.5 text-dark-on-surface-variant"
          >
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}
