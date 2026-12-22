import { Reveal } from "@/components/Reveal";
import Section from "@/components/Section";
import { experiences } from "@/data/profile";

const ExperienceSection = () => (
  <Section id="experience" title="Experience">
    <div className="space-y-12">
      {experiences.map((job) => (
        <Reveal key={job.company} from="right" className="grid gap-3 md:grid-cols-[1fr_2.5fr] md:gap-8">
          <p className="text-sm font-medium text-muted-foreground md:pt-1">{job.period}</p>
          <div>
            <h3 className="text-xl font-bold uppercase">{job.title}</h3>
            <p className="text-primary">{job.company}</p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-muted-foreground marker:text-primary">
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </Reveal>
      ))}
    </div>
  </Section>
);

export default ExperienceSection;
