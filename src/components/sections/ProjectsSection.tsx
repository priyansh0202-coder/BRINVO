import { StudioIcon } from "@/components/icons";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PROJECTS } from "@/data/projects";
import { getRevealProps } from "@/lib/reveal";

export function ProjectsSection() {
  return (
    <section
      id="work"
      className="bg-light-surface text-light-on-surface py-20 md:py-28"
    >
      <Container>
        <div
          {...getRevealProps("fade-up")}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-14"
        >
          <SectionHeading
            eyebrow="Client Builds"
            eyebrowIndex="02"
            tone="light"
            title="Selected Work"
            description="A look at the websites, custom software, and digital solutions we've built for clients."
          />

          <Button
            href="#contact"
            variant="outline-light"
            size="md"
            className="self-start md:self-end"
          >
            <span>Start a Similar Project</span>
            <StudioIcon name="arrow-up-right" size={16} />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {PROJECTS.map((project, index) => (
            <div key={project.id} {...getRevealProps("fade-up", index)}>
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
