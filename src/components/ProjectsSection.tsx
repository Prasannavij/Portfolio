import { ArrowRight, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import Pipeline from "@/components/Pipeline";
import { Reveal } from "@/components/Reveal";
import Section from "@/components/Section";
import { profile } from "@/data/profile";
import { projects, type Project } from "@/data/projects";

const ProjectLinks = ({ project }: { project: Project }) => (
  <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
    {project.details && (
      <Link
        to={`/projects/${project.slug}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={project.details.steps ? `How ${project.title} works` : `More about ${project.title}`}
        className="inline-flex items-center gap-1.5 text-primary hover:underline"
      >
        {project.details.steps ? "How it works" : "Learn more"} <ArrowRight size={15} />
      </Link>
    )}
    {project.links.map((link) => (
      <a
        key={link.href}
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${project.title}: ${link.label}`}
        className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground hover:underline"
      >
        {link.label} <ExternalLink size={14} />
      </a>
    ))}
    {project.note && <span className="font-normal text-muted-foreground">{project.note}</span>}
  </div>
);

const FeaturedCard = ({ project, number }: { project: Project; number: number }) => (
  <article className="card flex h-full flex-col">
    <div className="flex flex-1 flex-col p-6">
      <div className="flex items-center gap-5">
        <span aria-hidden="true" className="font-display text-5xl text-primary">
          0{number}
        </span>
        <div>
          <h3 className="text-xl font-bold uppercase">{project.title}</h3>
          <p className="text-sm text-muted-foreground">{project.kind}</p>
        </div>
      </div>
      <p className="mt-3 leading-relaxed text-muted-foreground">{project.tagline}</p>
      {project.details?.steps && (
        <div className="mt-5">
          <Pipeline steps={project.details.steps} compact />
        </div>
      )}
      {project.details?.features && (
        <ul aria-label="What it can do" className="mt-5 grid list-disc gap-x-8 gap-y-1.5 pl-5 text-sm marker:text-primary sm:grid-cols-2">
          {project.details.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      )}
      <ul className="mb-6 mt-5 flex flex-wrap gap-2" aria-label="Technologies">
        {project.tech.map((t) => (
          <li key={t} className="tech-badge">
            {t}
          </li>
        ))}
      </ul>
      <div className="mt-auto">
        <ProjectLinks project={project} />
      </div>
    </div>
  </article>
);

/** How many smaller projects to list. The rest are on GitHub and in "Search my work". */
const MORE_PROJECTS = 3;

const ProjectsSection = () => (
  <Section id="projects" title="Selected projects" intro="AI systems I've built at work and on my own, from agents to computer vision.">
    <div className="grid gap-6 lg:grid-cols-2">
      {projects
        .filter((p) => p.featured)
        .map((project, i) => (
          <Reveal key={project.slug} from={i % 2 ? "right" : "left"}>
            <FeaturedCard project={project} number={i + 1} />
          </Reveal>
        ))}
    </div>
    <h3 className="mb-2 mt-14 text-xl font-bold uppercase">More projects</h3>
    <ul className="divide-y divide-border">
      {projects
        .filter((p) => !p.featured)
        .slice(0, MORE_PROJECTS)
        .map((project) => (
          <li key={project.slug}>
            <Reveal from="left" className="grid gap-2 py-5 md:grid-cols-[1fr_2fr_8rem] md:items-baseline md:gap-8">
              <div>
                <p className="font-medium">{project.title}</p>
                <p className="text-sm text-muted-foreground">{project.kind}</p>
              </div>
              <p className="text-muted-foreground">{project.tagline}</p>
              <ProjectLinks project={project} />
            </Reveal>
          </li>
        ))}
    </ul>
    <a href={`${profile.github}?tab=repositories`} target="_blank" rel="noopener noreferrer" className="btn-outline mt-6">
      See all on GitHub <ArrowRight size={16} aria-hidden="true" />
    </a>
  </Section>
);

export default ProjectsSection;
