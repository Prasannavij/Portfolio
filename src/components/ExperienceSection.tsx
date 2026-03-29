import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    title: "Associate AI Engineer",
    company: "Zlendo Technologies Private Limited",
    points: [
      "March 2025 - Present",
      "Fine-tuned LLMs and Stable Diffusion models to improve output quality and performance",
      "Built end-to-end AI pipelines with backend, frontend, and database integration",
      "Improved model performance, response accuracy, and scalability in production environments",
    ],
  },
  {
    title: "Project Intern",
    company: "C-DAC Delhi",
    points: [
      "July 2023 - September 2023",
      "Enhanced EOG signal processing efficiency by 25% using machine learning techniques",
      "Improved stress detection precision by 20% in collaboration with Neuro Cognitive AI & XR team",
      "Streamlined documentation processes to reduce report prep time by 30%",
    ],
  },
];

const ExperienceSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="section-padding">
      <div className="container mx-auto max-w-4xl" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-border hidden md:block" />

          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 * i }}
                className="flex gap-6"
              >
                <div className="hidden md:flex flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 border border-primary/30 items-center justify-center z-10">
                  <Briefcase size={18} className="text-primary" />
                </div>
                <div className="glass-card rounded-2xl p-6 flex-1">
                  <h3 className="font-heading font-semibold text-lg">{exp.title}</h3>
                  {exp.company && (
                    <p className="text-primary text-sm mb-3">{exp.company}</p>
                  )}
                  <ul className="space-y-2">
                    {exp.points.map((point, j) => (
                      <li key={j} className="text-muted-foreground text-sm flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
