import Image from "next/image";
import { ExternalLink, Github } from "lucide-react";
import { projects, type Project } from "@/data/projects";
import { Button } from "../ui/button";
import { Section } from "../common/Section";
import { SectionHeading } from "../common/SectionHeading";
import { TechList } from "../common/TechBadge";
import { LandingsShowcase } from "./LandingsShowcase";

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {project.status && (
        <p className="inline-flex h-9 items-center rounded-md border border-dashed px-3 text-sm font-medium text-muted-foreground">
          {project.status}
        </p>
      )}
      {project.demo && (
        <Button size="sm" asChild>
          <a href={project.demo} target="_blank" rel="noopener noreferrer" aria-label={`Demo de ${project.title}`}>
            <ExternalLink className="mr-2 h-4 w-4" aria-hidden="true" />
            Demo
          </a>
        </Button>
      )}
      {project.github && (
        <Button variant="outline" size="sm" asChild>
          <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`Código de ${project.title} en GitHub`}>
            <Github className="mr-2 h-4 w-4" aria-hidden="true" />
            Código
          </a>
        </Button>
      )}
    </div>
  );
}

function FeaturedCard({ project }: { project: Project }) {
  return (
    <article className="group grid overflow-hidden rounded-3xl border bg-card transition-colors duration-300 hover:border-primary lg:grid-cols-[1.25fr_1fr]">
      <div className="relative aspect-[16/10] overflow-hidden border-b bg-muted lg:aspect-auto lg:min-h-[22rem] lg:border-b-0 lg:border-r">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(min-width: 1024px) 640px, 100vw"
          className="object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-col justify-center p-6 sm:p-10">
        <p className="mb-3 text-xs font-bold uppercase tracking-widest text-primary">Proyecto destacado</p>
        <h3 className="font-display-tight text-display-md">{project.title}</h3>
        <p className="mt-4 leading-relaxed text-muted-foreground">{project.description}</p>
        <div className="my-6">
          <TechList items={project.technologies} label={`Tecnologías de ${project.title}`} />
        </div>
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}

function FocusCard({ project }: { project: Project }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border bg-card transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-primary">
      <div className="relative aspect-[16/9] overflow-hidden border-b bg-muted">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(min-width: 1024px) 530px, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display-tight text-3xl">{project.title}</h3>
        <p className="mb-5 mt-3 flex-1 leading-relaxed text-muted-foreground">{project.description}</p>
        <div className="mb-5">
          <TechList items={project.technologies} label={`Tecnologías de ${project.title}`} />
        </div>
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}

function CompactCard({ project }: { project: Project }) {
  return (
    <article className="group flex h-full flex-col gap-4 rounded-2xl border bg-card p-4 transition-colors duration-300 hover:border-primary sm:flex-row sm:gap-5">
      <div className="relative aspect-[16/9] shrink-0 self-start overflow-hidden rounded-lg border bg-muted max-sm:w-full sm:w-36">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(min-width: 640px) 144px, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <h3 className="font-display-tight text-xl">{project.title}</h3>
        <p className="mb-4 mt-1 flex-1 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}

const inTier = (tier: Project["tier"]) => projects.filter((project) => project.tier === tier);

export function ProjectsSection() {
  return (
    <Section id="projects" titleId="projects-title" tone="tint">
      <SectionHeading id="projects-title">Proyectos</SectionHeading>

      <div className="space-y-6">
        {inTier("lead").map((project) => (
          <FeaturedCard key={project.title} project={project} />
        ))}
        <ul className="grid gap-6 md:grid-cols-2">
          {inTier("focus").map((project) => (
            <li key={project.title}>
              <FocusCard project={project} />
            </li>
          ))}
        </ul>
        <ul className="grid gap-6 lg:grid-cols-2">
          {inTier("more").map((project) => (
            <li key={project.title}>
              <CompactCard project={project} />
            </li>
          ))}
        </ul>
      </div>

      <LandingsShowcase />
    </Section>
  );
}
