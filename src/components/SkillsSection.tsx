import { ArrowRight, Database, FlaskConical, Hammer, Rocket, Search, Sparkle } from "lucide-react";
import { Link } from "react-router-dom";
import { Reveal } from "@/components/Reveal";
import { process, skills } from "@/data/profile";

const icons = [Search, Database, Hammer, FlaskConical, Rocket];

const SkillsSection = () => (
  <section id="skills" aria-labelledby="skills-title" className="border-t border-primary/25">
    <div className="mx-auto grid max-w-6xl lg:grid-cols-[1.35fr_1fr_0.62fr]">
      <div className="px-4 py-16 md:px-8 lg:border-r lg:border-primary/25 xl:pl-0">
        <h2 id="skills-title" className="mb-8 text-2xl font-bold uppercase">
          Skills
        </h2>
        <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
          {skills.map((group, i) => (
            <Reveal key={group.title} from="left" delay={(i % 2) * 0.1}>
              <h3 className="mb-3 text-sm font-semibold uppercase text-primary">{group.title}</h3>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <li key={skill} className="tech-badge">
                    {skill}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="border-t border-primary/25 px-4 py-16 md:px-8 lg:border-t-0">
        <h2 className="mb-8 text-2xl font-bold uppercase">How I work</h2>
        <ol>
          {process.map(({ title, text }, i) => {
            const Icon = icons[i];
            return (
              <li key={title} className="group/step">
                <Reveal delay={i * 0.08} className="relative flex gap-4 pb-8 group-last/step:pb-0">
                  {i < process.length - 1 && (
                    <span aria-hidden="true" className="absolute left-[3.7rem] top-11 h-[calc(100%-2.75rem)] w-px bg-border" />
                  )}
                  <span aria-hidden="true" className="w-6 pt-2 font-display text-lg text-primary">
                    0{i + 1}
                  </span>
                  <span className="icon-ring" aria-hidden="true">
                    <Icon size={18} />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold uppercase text-primary">{title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{text}</p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>

      <Reveal from="right" className="flex flex-col justify-between gap-10 bg-brand px-6 py-12 text-white lg:py-16">
        <p className="text-2xl font-semibold leading-snug">Got a problem that AI could solve?</p>
        <p aria-hidden="true" className="font-script text-6xl leading-none">
          Prasanna
        </p>
        <Link to="/#contact" className="group inline-flex items-center gap-2 font-semibold uppercase leading-snug">
          <span>
            <Sparkle size={16} className="mb-3 fill-current" aria-hidden="true" />
            Let's build it together
          </span>
          <ArrowRight size={20} className="shrink-0 self-end transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </Reveal>
    </div>
  </section>
);

export default SkillsSection;
