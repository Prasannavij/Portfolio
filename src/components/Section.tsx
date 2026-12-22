import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

interface SectionProps {
  id: string;
  title: string;
  intro?: string;
  className?: string;
  children: ReactNode;
}

const Section = ({ id, title, intro, className, children }: SectionProps) => (
  <section id={id} aria-labelledby={`${id}-title`} className={cn("section-padding border-t border-primary/25", className)}>
    <div className="mx-auto max-w-6xl">
      <Reveal from="left" className="mb-10">
        <div className="flex items-center gap-6">
          <h2 id={`${id}-title`} className="text-2xl font-bold uppercase md:text-3xl">
            {title}
          </h2>
          <span aria-hidden="true" className="h-px flex-1 bg-border" />
        </div>
        {intro && <p className="mt-3 max-w-2xl text-lg text-muted-foreground">{intro}</p>}
      </Reveal>
      {children}
    </div>
  </section>
);

export default Section;
