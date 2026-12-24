import Image from "next/image";
import { StudioIcon } from "@/components/icons";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { JOURNAL_ARTICLES, type JournalVisualTone } from "@/data/journal";
import { getRevealProps } from "@/lib/reveal";
import { cn } from "@/lib/utils";

const VISUAL_TONE_CLASSES: Record<
  JournalVisualTone,
  { bg: string; badge: string; accent: string }
> = {
  dark: {
    bg: "bg-dark-surface text-dark-on-surface",
    badge: "bg-lavender text-on-lavender",
    accent: "bg-yellow",
  },
  indigo: {
    bg: "bg-indigo text-on-indigo",
    badge: "bg-yellow text-on-yellow",
    accent: "bg-lavender",
  },
  lavender: {
    bg: "bg-lavender text-on-lavender",
    badge: "bg-dark-surface text-dark-on-surface",
    accent: "bg-indigo",
  },
};

export function JournalSection() {
  return (
    <section
      id="journal"
      className="bg-light-surface text-light-on-surface py-20 md:py-28"
    >
      <Container>
        <div {...getRevealProps("fade-up")} className="mb-12 md:mb-14">
          <SectionHeading
            eyebrow="Journal"
            eyebrowIndex="06"
            tone="light"
            title="Ideas, insights & perspectives."
            description="Practical notes on building websites, choosing custom software, and applying AI thoughtfully inside growing businesses."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {JOURNAL_ARTICLES.map((article, index) => {
            const tone = VISUAL_TONE_CLASSES[article.visualTone];
            return (
              <div key={article.id} {...getRevealProps("fade-up", index)}>
                <article
                  className="group h-full flex flex-col justify-between rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-5 transition-colors duration-200 hover:border-light-on-surface/40"
                >
                <div>
                  {/* Editorial Photo Header */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-dark-surface mb-5">
                    <Image
                      src={article.imageSrc}
                      alt={article.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-b from-dark-surface/70 via-dark-surface/10 to-dark-surface/40"
                    />
                    <div className="relative z-10 p-4 flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          "type-mono-sm rounded-full px-3 py-1",
                          tone.badge
                        )}
                      >
                        {article.category}
                      </span>
                      <span className="type-mono-sm rounded-full bg-dark-surface/80 backdrop-blur-sm px-2.5 py-1 text-dark-on-surface">
                        {article.index}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <span className="type-mono-sm text-light-on-surface-variant block">
                      {article.statusLabel}
                    </span>
                    <h3 className="type-title-lg text-light-on-surface group-hover:text-indigo transition-colors">
                      {article.title}
                    </h3>
                    <p className="type-body-md text-light-on-surface-variant">
                      {article.description}
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-light-outline-variant">
                  <a
                    href={article.href}
                    className="inline-flex items-center gap-2 type-label-lg font-medium text-light-on-surface hover:text-indigo transition-colors rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo"
                  >
                    <span>Discuss this topic</span>
                    <StudioIcon name="arrow-up-right" size={16} />
                  </a>
                </div>
                </article>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
