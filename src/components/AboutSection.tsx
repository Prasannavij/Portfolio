import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Brain, Cpu, Database } from "lucide-react";

const AboutSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const highlights = [
    { icon: Brain, label: "Machine Learning" },
    { icon: Cpu, label: "Computer Vision" },
    { icon: Database, label: "Data Engineering" },
  ];

  return (
    <section id="about" className="section-padding">
      <div className="container mx-auto max-w-5xl" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-card rounded-2xl p-8 md:p-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2">
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                Associate AI Engineer with expertise in machine learning, computer vision, and real-time system development. Experienced in designing end-to-end AI pipelines (data processing, training, deployment) with backend and frontend integration. 
                Skilled in Python, SQL, YOLO, MediaPipe, FastAPI and Azure AI fundamentals.
              </p>
              <p className="text-muted-foreground text-base sm:text-lg leading-relaxed mb-8 text-center sm:text-left">
                <span className="block sm:inline">Contact: </span>
                <span className="block sm:inline break-all">prasannavijayakumar08@gmail.com</span>
                <span className="block sm:inline">| +91 9092425003</span>
                <span className="block sm:inline">| Madurai, Tamil Nadu</span>
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                Portfolio: <a href="https://app.zlendorealty.com/signin" target="_blank" rel="noopener noreferrer" className="text-primary underline">ZlendorRealty App</a> | <a href="http://188.208.141.17:4460/" target="_blank" rel="noopener noreferrer" className="text-primary underline">iDocx</a>
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {highlights.map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.4 + i * 0.1 }}
                    className="flex items-center gap-3 p-4 rounded-xl bg-muted/50 border border-border"
                  >
                    <item.icon size={20} className="text-primary flex-shrink-0" />
                    <span className="text-sm font-medium">{item.label}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="sticky top-28 h-[360px] w-full rounded-2xl overflow-hidden border border-primary/30 shadow-xl">
              <img
                src="/my_pic.jpg"
                alt="Profile photo"
                className="w-full h-full object-cover transition-transform duration-500 ease-in-out hover:-translate-y-2 hover:scale-105"
                loading="lazy"
                onError={(event) => {
                  const target = event.currentTarget;
                  if (!target.dataset.fallback) {
                    target.src = "/placeholder.svg";
                    target.dataset.fallback = "true";
                  }
                }}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
