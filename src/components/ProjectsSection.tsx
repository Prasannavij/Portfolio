import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Activity, Database, Github } from "lucide-react";

const projects = [
  {
    icon: Github,
    title: "GitHub Repository",
    description:
      "Source code and live updates for my AI portfolio are available on GitHub.",
    tech: ["React", "TypeScript", "AI", "Full Stack"],
    stat: "Code Repo",
    link: "https://github.com/Prasannavij",
  },
  {
    icon: ExternalLink,
    title: "ZlendorRealty Web AI Suite",
    description:
      "End-to-end AI pipeline implementation for ZlendorRealty with LLM/vision features. Live app: https://app.zlendorealty.com/signin.",
    tech: ["React", "FastAPI", "YOLO", "Azure AI", "LLM"],
    stat: "Production Ready",
    link: "https://app.zlendorealty.com/signin",
  },
  {
    icon: ExternalLink,
    title: "iDocx Document Intelligence",
    description:
      "iDocx platform integration for automated doc parsing and AI insights. Live URL: http://188.208.141.17:4460/.",
    tech: ["Python", "OCR", "NLP", "API"],
    stat: "Demo Live",
    link: "http://188.208.141.17:4460/",
  },
  {
    icon: Activity,
    title: "Exercise & Physiotherapy Monitoring System",
    description:
      "Real-time exercise monitoring achieving 95% accuracy using ML and MediaPipe pose estimation. Integrated RapidAPI and Gemini for enhanced functionality.",
    tech: ["Python", "MediaPipe", "ML", "RapidAPI", "Gemini"],
    stat: "95% Accuracy",
  },
  {
    icon: Database,
    title: "Housing Data Cleaning (SQL)",
    description:
      "Comprehensive data cleaning pipeline processing 50,000+ housing records. Reduced processing time by 40% through optimized SQL queries.",
    tech: ["SQL", "Data Cleaning", "ETL"],
    stat: "50K+ Records",
  },
];

const ProjectsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="section-padding bg-muted/20">
      <div className="container mx-auto max-w-5xl" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 * i }}
              className="glass-card rounded-2xl p-6 flex flex-col hover:border-primary/30 transition-all group hover:-translate-y-2 hover:scale-[1.02] hover:shadow-2xl duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <project.icon size={22} className="text-primary" />
                </div>
                <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                  {project.stat}
                </span>
              </div>

              <h3 className="font-heading font-semibold text-base mb-3 leading-snug">
                {project.title}
              </h3>

              <p className="text-muted-foreground text-sm leading-relaxed mb-5 flex-1">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-1.5 mb-5">
                {project.tech.map((t) => (
                  <span key={t} className="tech-badge text-[11px]">
                    {t}
                  </span>
                ))}
              </div>

              <a
                href={project.link ?? "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
              >
                <ExternalLink size={14} />
                Visit
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
