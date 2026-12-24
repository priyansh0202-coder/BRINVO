import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PROCESS_STEPS } from "@/data/process";
import { getRevealProps } from "@/lib/reveal";

export function ApproachSection() {
  return (
    <section className="bg-light-surface text-light-on-surface py-20 md:py-28">
      <Container>
        <div {...getRevealProps("fade-up")} className="mb-12 md:mb-16">
          <SectionHeading
            eyebrow="Our Approach"
            eyebrowIndex="04"
            tone="light"
            title="A thoughtful process. Better outcomes."
            description="Every engagement follows a structured, transparent path from initial discovery through long-term evolution."
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-light-outline-variant">
          {PROCESS_STEPS.map((step, index) => (
            <article
              key={step.index}
              {...getRevealProps("fade-up", index)}
              className="flex flex-col justify-between gap-6 py-8 sm:px-6 first:sm:pl-0 last:lg:pr-0 border-b lg:border-b-0 lg:border-r last:border-r-0 border-light-outline-variant"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="type-mono-sm inline-flex items-center rounded-full bg-light-surface-container px-3 py-1 text-light-on-surface">
                    {step.index} / {step.title}
                  </span>
                </div>

                <h3 className="type-headline-md text-light-on-surface pt-1">
                  {step.title}
                </h3>

                <p className="type-body-md text-light-on-surface-variant">
                  {step.description}
                </p>
              </div>

              <div className="pt-4 border-t border-light-outline-variant/70">
                <span className="type-mono-sm text-indigo uppercase tracking-wider">
                  {step.focusTag}
                </span>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
